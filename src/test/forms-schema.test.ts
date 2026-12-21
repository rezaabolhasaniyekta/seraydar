import { describe, expect, it } from "vitest";

import { contactMessageSchema, normalizeMobile, serviceRequestSchema } from "@/lib/forms.schema";

describe("mobile number rule", () => {
  it("accepts Persian digits, spaces and a +98 prefix as the same number", () => {
    expect(normalizeMobile("۰۹۱۲ ۱۲۳ ۴۵۶۷")).toBe("09121234567");
    expect(normalizeMobile("+989121234567")).toBe("09121234567");
    expect(normalizeMobile("9121234567")).toBe("09121234567");
  });

  it("rejects a request whose number is not an Iranian mobile", () => {
    const result = serviceRequestSchema.safeParse({ fullName: "علی رضایی", phone: "02112345678" });
    expect(result.success).toBe(false);
  });

  it("stores a valid request with the normalized number", () => {
    const result = serviceRequestSchema.parse({ fullName: " علی رضایی ", phone: "۰۹۱۲۱۲۳۴۵۶۷" });
    expect(result).toMatchObject({ fullName: "علی رضایی", phone: "09121234567", units: null });
  });
});

describe("contact message rule", () => {
  it("rejects an empty message", () => {
    const result = contactMessageSchema.safeParse({
      fullName: "مریم احمدی",
      phone: "09121234567",
      message: "  ",
    });
    expect(result.success).toBe(false);
  });
});
