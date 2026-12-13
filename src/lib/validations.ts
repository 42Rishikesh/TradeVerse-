/* ============================================
   TradeVerse — Zod Validation Schemas
   ============================================ */

import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid mobile number")
    .optional()
    .or(z.literal("")),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  role: z.enum(["buyer", "supplier"]),
  company: z.string().optional(),
  country: z.string().optional(),
  emailVerificationToken: z.string().optional(),
  phoneVerificationToken: z.string().optional(),
});

export const loginSchema = z
  .object({
    email: z.string().email("Invalid email address").optional(),
    phone: z
      .string()
      .regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid mobile number")
      .optional(),
    password: z.string().min(1, "Password is required"),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: "Email or mobile number is required",
    path: ["email"],
  });

export const createProductSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  priceMin: z.number().positive("Price must be positive"),
  priceMax: z.number().positive("Price must be positive"),
  moq: z.number().int().positive().default(1),
  moqUnit: z.string().default("pieces"),
  leadTime: z.string().optional(),
  countryOfOrigin: z.string().optional(),
  specifications: z.record(z.string(), z.string()).optional(),
  tags: z.array(z.string()).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const createRFQSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  quantity: z.number().int().positive("Quantity must be positive"),
  quantityUnit: z.string().default("pieces"),
  targetPrice: z.number().positive().optional(),
  currency: z.string().default("USD"),
  destination: z.string().optional(),
  deadline: z.string().optional(),
});

export const submitQuoteSchema = z.object({
  unitPrice: z.number().positive("Price must be positive"),
  totalPrice: z.number().positive("Total must be positive"),
  leadTime: z.string().optional(),
  message: z.string().optional(),
});

export const createOrderSchema = z.object({
  productId: z.string(),
  supplierId: z.string(),
  companyId: z.string().optional(),
  productTitle: z.string(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
  totalAmount: z.number().positive(),
  shippingAddress: z.string().optional(),
  notes: z.string().optional(),
});

export const sendMessageSchema = z.object({
  receiverId: z.string(),
  content: z.string().min(1, "Message cannot be empty"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type CreateRFQInput = z.infer<typeof createRFQSchema>;
export type SubmitQuoteInput = z.infer<typeof submitQuoteSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
