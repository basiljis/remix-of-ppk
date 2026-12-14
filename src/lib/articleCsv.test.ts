/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { articleTableCsv } from "./articleCsv";

test("скачиваемая таблица сохраняет кириллицу и кавычки", () => {
  assert.equal(articleTableCsv([["Направление", 'План "А"']]), '\uFEFF"Направление";"План ""А"""');
});
test("ячейки CSV не выполняются как формулы", () => {
  assert.equal(articleTableCsv([["=1+1"]]), '\uFEFF"\'=1+1"');
});