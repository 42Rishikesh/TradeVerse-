import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { recognizeProductsFromVisual } from "@/lib/visual-search";

const visualSearchSchema = z.object({
  fileName: z.string().optional(),
  imageDataUrl: z.string().optional(),
  features: z.object({
    avgRgb: z.tuple([z.number(), z.number(), z.number()]),
    brightness: z.number().min(0).max(1),
    saturation: z.number().min(0).max(1),
    edgeDensity: z.number().min(0).max(1),
  }),
});

async function tryGeminiVision(imageDataUrl: string): Promise<{
  detectedObject?: string;
  keywords: string[];
} | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;

  try {
    const [, mimeType, base64Data] = match;
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Identify the commercial or industrial B2B product in this image. Respond strictly as JSON: {\"object\": string, \"keywords\": string[]} with 4 concise lowercase product keywords.",
                },
                { inlineData: { mimeType, data: base64Data } },
              ],
            },
          ],
        }),
      }
    );
    if (!res.ok) return null;
    const payload = await res.json();
    const text: string | undefined = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      detectedObject: typeof parsed.object === "string" ? parsed.object : undefined,
      keywords: Array.isArray(parsed.keywords)
        ? parsed.keywords.filter((k: unknown): k is string => typeof k === "string")
        : [],
    };
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = visualSearchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid visual search payload" },
        { status: 400 }
      );
    }

    const { fileName, imageDataUrl, features } = parsed.data;
    const visionResult = imageDataUrl ? await tryGeminiVision(imageDataUrl) : null;

    const result = recognizeProductsFromVisual(
      { ...features, fileName },
      visionResult?.keywords ?? [],
      undefined,
      visionResult?.detectedObject
    );

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to analyze product image" },
      { status: 500 }
    );
  }
}
