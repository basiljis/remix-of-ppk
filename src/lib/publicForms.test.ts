/// <reference types="node" />
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { contactRequestSchema, manualOrganizationSchema } from "./publicForms";

describe("Ручная организация", () => {
  test("принимает введённое вручную название и регион", () => {
    assert.deepEqual(manualOrganizationSchema.parse({ name: "  Центр развития  ", regionId: "77" }), { name: "Центр развития", regionId: "77" });
  });
  test("без названия нельзя оформить организацию", () => {
    assert.equal(manualOrganizationSchema.safeParse({ name: "", regionId: "77" }).success, false);
  });
});
describe("Обращения", () => {
  const request = { fullName: "Ирина", email: "irina@example.org", message: "Нужна помощь с регистрацией", consent: true };
  test("обращение требует согласия на обработку данных", () => {
    assert.equal(contactRequestSchema.safeParse({ ...request, consent: false }).success, false);
  });
  test("почта для ответа должна быть корректной", () => {
    assert.equal(contactRequestSchema.safeParse({ ...request, email: "not-an-email" }).success, false);
  });
});