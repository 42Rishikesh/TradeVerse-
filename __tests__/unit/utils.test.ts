import { describe, it, expect } from "vitest";
import { cn, formatCurrency, formatNumber, slugify, truncate, getInitials, timeAgo } from "@/lib/utils";

// ============================================
// cn() — class merging
// ============================================
describe("cn()", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });

  it("merges Tailwind conflicts (last wins)", () => {
    const result = cn("px-4", "px-6");
    expect(result).toBe("px-6");
  });

  it("handles undefined and null gracefully", () => {
    expect(cn("a", undefined, null, "b")).toBe("a b");
  });

  it("returns empty string for no args", () => {
    expect(cn()).toBe("");
  });
});

// ============================================
// formatCurrency()
// ============================================
describe("formatCurrency()", () => {
  it("formats USD by default", () => {
    const result = formatCurrency(1234.56);
    expect(result).toContain("1,234.56");
  });

  it("formats whole numbers without unnecessary decimals", () => {
    const result = formatCurrency(500);
    expect(result).toContain("500");
  });

  it("handles zero", () => {
    const result = formatCurrency(0);
    expect(result).toContain("0");
  });

  it("formats large numbers", () => {
    const result = formatCurrency(1000000);
    expect(result).toContain("1,000,000");
  });
});

// ============================================
// formatNumber()
// ============================================
describe("formatNumber()", () => {
  it("formats millions with M suffix", () => {
    expect(formatNumber(2500000)).toBe("2.5M");
  });

  it("formats thousands with K suffix", () => {
    expect(formatNumber(15000)).toBe("15.0K");
  });

  it("returns raw number below 1000", () => {
    expect(formatNumber(999)).toBe("999");
  });

  it("handles exactly 1000", () => {
    expect(formatNumber(1000)).toBe("1.0K");
  });

  it("handles exactly 1000000", () => {
    expect(formatNumber(1000000)).toBe("1.0M");
  });

  it("handles zero", () => {
    expect(formatNumber(0)).toBe("0");
  });
});

// ============================================
// slugify()
// ============================================
describe("slugify()", () => {
  it("converts text to slug", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(slugify("Solar Panel (250W) #1")).toBe("solar-panel-250w-1");
  });

  it("handles multiple spaces", () => {
    expect(slugify("too   many   spaces")).toBe("too-many-spaces");
  });

  it("lowercases text", () => {
    expect(slugify("ALL CAPS")).toBe("all-caps");
  });
});

// ============================================
// truncate()
// ============================================
describe("truncate()", () => {
  it("truncates long text and adds ellipsis", () => {
    expect(truncate("This is a very long description", 10)).toBe("This is a ...");
  });

  it("does not truncate short text", () => {
    expect(truncate("Short", 10)).toBe("Short");
  });

  it("handles exact length", () => {
    expect(truncate("12345", 5)).toBe("12345");
  });
});

// ============================================
// getInitials()
// ============================================
describe("getInitials()", () => {
  it("returns initials from full name", () => {
    expect(getInitials("John Doe")).toBe("JD");
  });

  it("handles single name", () => {
    expect(getInitials("John")).toBe("J");
  });

  it("limits to 2 characters", () => {
    expect(getInitials("John Michael Doe")).toBe("JM");
  });

  it("uppercases initials", () => {
    expect(getInitials("john doe")).toBe("JD");
  });
});

// ============================================
// timeAgo()
// ============================================
describe("timeAgo()", () => {
  it("returns 'Just now' for recent dates", () => {
    expect(timeAgo(new Date())).toBe("Just now");
  });

  it("returns minutes ago", () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000);
    expect(timeAgo(fiveMinAgo)).toBe("5m ago");
  });

  it("returns hours ago", () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(timeAgo(twoHoursAgo)).toBe("2h ago");
  });

  it("returns days ago", () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    expect(timeAgo(threeDaysAgo)).toBe("3d ago");
  });

  it("returns months ago", () => {
    const twoMonthsAgo = new Date(Date.now() - 65 * 24 * 60 * 60 * 1000);
    expect(timeAgo(twoMonthsAgo)).toBe("2mo ago");
  });

  it("handles string dates", () => {
    const result = timeAgo("2020-01-01T00:00:00Z");
    expect(result).toMatch(/mo ago/);
  });
});
