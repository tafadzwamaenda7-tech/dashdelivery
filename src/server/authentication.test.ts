import { describe, expect, it } from "vitest";

import { canTransition } from "./services/order-lifecycle";
import { loginSchema, registrationSchema } from "./validation";

describe("authentication validation", () => {
  it("accepts a valid customer registration", () => {
    const result = registrationSchema.safeParse({
      fullName: "Tinashe Moyo",
      phone: "+263775748233",
      email: "tinashe@example.com",
      password: "a-secure-password-123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects weak or malformed registration data", () => {
    const result = registrationSchema.safeParse({
      fullName: "A",
      phone: "1",
      email: "not-an-email",
      password: "short",
    });
    expect(result.success).toBe(false);
  });

  it("normalizes login email before lookup", () => {
    expect(
      loginSchema.parse({ email: "  CUSTOMER@EXAMPLE.COM ", password: "password-123456" }),
    ).toEqual({
      email: "customer@example.com",
      password: "password-123456",
    });
  });
});

describe("order authorization workflow", () => {
  it("allows only valid lifecycle transitions", () => {
    expect(canTransition("PENDING", "CONFIRMED")).toBe(true);
    expect(canTransition("CONFIRMED", "DELIVERED")).toBe(false);
    expect(canTransition("DELIVERED", "PENDING")).toBe(false);
  });
});
