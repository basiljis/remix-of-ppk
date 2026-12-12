/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateParentingDemo } from "./parentingDemo";

test("пример использует те же шкалы и инверсию вопросов 5 и 7, что личный кабинет", () => {
  assert.deepEqual(calculateParentingDemo(Array(12).fill(5)), { warmth: 5, control: 3, involvement: 5 });
});
test("результат недоступен без всех 12 ответов", () => {
  assert.throws(() => calculateParentingDemo(Array(11).fill(3)));
});