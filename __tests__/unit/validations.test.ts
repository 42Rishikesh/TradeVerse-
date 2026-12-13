import { describe, it, expect } from "vitest";
import {
  registerSchema,
  loginSchema,
  createProductSchema,
  createRFQSchema,
  submitQuoteSchema,
  createOrderSchema,
  sendMessageSchema,
} from "@/lib/validations";

// ============================================
// registerSchema
// ============================================
describe("registerSchema", () => {
  const validData = {
    email: "user@example.com",
    password: "password123",
    firstName: "John",
    lastName: "Doe",
    role: "buyer" as const,
  };

  it("validates correct registration data", () => {
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = registerSchema.safeParse({ ...validData, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects empty email", () => {
    const result = registerSchema.safeParse({ ...validData, email: "" });
    expect(result.success).toBe(false);
  });

  it("rejects short password (< 8 chars)", () => {
    const result = registerSchema.safeParse({ ...validData, password: "short" });
    expect(result.success).toBe(false);
  });

  it("rejects empty first name", () => {
    const result = registerSchema.safeParse({ ...validData, firstName: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty last name", () => {
    const result = registerSchema.safeParse({ ...validData, lastName: "" });
    expect(result.success).toBe(false);
  });

  it("rejects invalid role", () => {
    const result = registerSchema.safeParse({ ...validData, role: "admin" });
    expect(result.success).toBe(false);
  });

  it("accepts supplier role", () => {
    const result = registerSchema.safeParse({ ...validData, role: "supplier" });
    expect(result.success).toBe(true);
  });

  it("allows optional company", () => {
    const result = registerSchema.safeParse({ ...validData, company: "Acme Inc" });
    expect(result.success).toBe(true);
  });

  it("allows missing company", () => {
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

// ============================================
// loginSchema
// ============================================
describe("loginSchema", () => {
  it("validates correct login", () => {
    const result = loginSchema.safeParse({ email: "user@test.com", password: "pass" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({ email: "bad", password: "pass" });
    expect(result.success).toBe(false);
  });

  it("validates correct login with mobile number", () => {
    const result = loginSchema.safeParse({ phone: "+91 90004 00701", password: "pass" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid mobile number", () => {
    const result = loginSchema.safeParse({ phone: "123", password: "pass" });
    expect(result.success).toBe(false);
  });

  it("rejects empty password", () => {
    const result = loginSchema.safeParse({ email: "user@test.com", password: "" });
    expect(result.success).toBe(false);
  });
});

// ============================================
// createProductSchema
// ============================================
describe("createProductSchema", () => {
  const validProduct = {
    title: "Solar Panel 250W",
    priceMin: 45,
    priceMax: 89,
  };

  it("validates correct product data", () => {
    const result = createProductSchema.safeParse(validProduct);
    expect(result.success).toBe(true);
  });

  it("rejects short title (< 3 chars)", () => {
    const result = createProductSchema.safeParse({ ...validProduct, title: "AB" });
    expect(result.success).toBe(false);
  });

  it("rejects negative price", () => {
    const result = createProductSchema.safeParse({ ...validProduct, priceMin: -10 });
    expect(result.success).toBe(false);
  });

  it("rejects zero priceMax", () => {
    const result = createProductSchema.safeParse({ ...validProduct, priceMax: 0 });
    expect(result.success).toBe(false);
  });

  it("accepts optional description", () => {
    const result = createProductSchema.safeParse({ ...validProduct, description: "Great product" });
    expect(result.success).toBe(true);
  });

  it("accepts optional tags array", () => {
    const result = createProductSchema.safeParse({ ...validProduct, tags: ["solar", "energy"] });
    expect(result.success).toBe(true);
  });

  it("accepts optional specifications record", () => {
    const result = createProductSchema.safeParse({
      ...validProduct,
      specifications: { voltage: "24V", wattage: "250W" },
    });
    expect(result.success).toBe(true);
  });
});

// ============================================
// createRFQSchema
// ============================================
describe("createRFQSchema", () => {
  const validRFQ = {
    title: "Need Solar Panels",
    quantity: 500,
  };

  it("validates correct RFQ", () => {
    const result = createRFQSchema.safeParse(validRFQ);
    expect(result.success).toBe(true);
  });

  it("rejects short title", () => {
    const result = createRFQSchema.safeParse({ ...validRFQ, title: "AB" });
    expect(result.success).toBe(false);
  });

  it("rejects zero quantity", () => {
    const result = createRFQSchema.safeParse({ ...validRFQ, quantity: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects negative quantity", () => {
    const result = createRFQSchema.safeParse({ ...validRFQ, quantity: -5 });
    expect(result.success).toBe(false);
  });

  it("accepts optional target price", () => {
    const result = createRFQSchema.safeParse({ ...validRFQ, targetPrice: 25.5 });
    expect(result.success).toBe(true);
  });

  it("defaults currency to USD", () => {
    const result = createRFQSchema.safeParse(validRFQ);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.currency).toBe("USD");
    }
  });
});

// ============================================
// submitQuoteSchema
// ============================================
describe("submitQuoteSchema", () => {
  it("validates correct quote", () => {
    const result = submitQuoteSchema.safeParse({ unitPrice: 25, totalPrice: 12500 });
    expect(result.success).toBe(true);
  });

  it("rejects zero unitPrice", () => {
    const result = submitQuoteSchema.safeParse({ unitPrice: 0, totalPrice: 100 });
    expect(result.success).toBe(false);
  });

  it("rejects negative totalPrice", () => {
    const result = submitQuoteSchema.safeParse({ unitPrice: 10, totalPrice: -100 });
    expect(result.success).toBe(false);
  });
});

// ============================================
// createOrderSchema
// ============================================
describe("createOrderSchema", () => {
  const validOrder = {
    productId: "prod-1",
    supplierId: "sup-1",
    productTitle: "Solar Panel",
    quantity: 100,
    unitPrice: 45,
    totalAmount: 4500,
  };

  it("validates correct order", () => {
    const result = createOrderSchema.safeParse(validOrder);
    expect(result.success).toBe(true);
  });

  it("rejects missing productId", () => {
    const { productId, ...rest } = validOrder;
    const result = createOrderSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects zero quantity", () => {
    const result = createOrderSchema.safeParse({ ...validOrder, quantity: 0 });
    expect(result.success).toBe(false);
  });
});

// ============================================
// sendMessageSchema
// ============================================
describe("sendMessageSchema", () => {
  it("validates correct message", () => {
    const result = sendMessageSchema.safeParse({
      receiverId: "user-123",
      content: "Hello, I need a quote",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty content", () => {
    const result = sendMessageSchema.safeParse({
      receiverId: "user-123",
      content: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing receiverId", () => {
    const result = sendMessageSchema.safeParse({ content: "Hello" });
    expect(result.success).toBe(false);
  });
});
