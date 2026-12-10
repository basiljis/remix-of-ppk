import { describe, expect, test } from "bun:test";
import { contactRequestSchema, manualOrganizationSchema } from "./publicForms";

describe("Ручная организация", () => {
  test("принимает введённое вручную название и регион", () => {
    expect(manualOrganizationSchema.parse({ name: "  Центр развития  ", regionId: "77" })).toEqual({ name: "Центр развития", regionId: "77" });
  });
  test("без названия нельзя оформить организацию", () => {
    expect(manualOrganizationSchema.safeParse({ name: "", regionId: "77" }).success).toBe(false);
  });
});
describe("Обращения", () => {
  const request = { fullName: "Ирина", email: "irina@example.org", message: "Нужна помощь с регистрацией", consent: true };
  test("обращение требует согласия на обработку данных", () => {
    expect(contactRequestSchema.safeParse({ ...request, consent: false }).success).toBe(false);
  });
  test("почта для ответа должна быть корректной", () => {
    expect(contactRequestSchema.safeParse({ ...request, email: "not-an-email" }).success).toBe(false);
  });
});