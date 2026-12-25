/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { publicPaths } from "./public-pages";

test("генерация включает статьи, гайды и документы, но не кабинеты", () => {
  const paths = publicPaths(["5-blokov-razvitiya-rebenka"]);
  assert.ok(paths.includes("/blog/5-blokov-razvitiya-rebenka"));
  assert.ok(paths.includes("/guides/pmpk-preparation"));
  assert.ok(paths.some(path => path.includes("/documents/")));
  assert.equal(paths.includes("/app"), false); assert.equal(paths.includes("/parent"), false);
});
test("лимит страниц не допускает безграничной генерации", () => {
  assert.throws(() => publicPaths(["post"], 2), /Сборка остановлена/);
  assert.throws(() => publicPaths(["..\/private"]), /Недопустимый адрес/);
});
test("каталоги и опубликованные профили включаются в карту, неверные slug запрещены", () => {
  const paths = publicPaths([], 2000, ["/s/public-specialist", "/o/public-org"]);
  assert.ok(paths.includes("/specialists")); assert.ok(paths.includes("/organizations"));
  assert.ok(paths.includes("/s/public-specialist")); assert.ok(paths.includes("/o/public-org"));
  assert.throws(() => publicPaths([], 2000, ["/s/../private"]), /Недопустимый адрес/);
});
