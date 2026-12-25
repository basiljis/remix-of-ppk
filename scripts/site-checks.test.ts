/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkClosedPage, checkIndexablePage, sitemapUrls } from "./site-checks";

const page = (head: string, body = "<h1>О платформе</h1>") => `<!doctype html><html><head>${head}</head><body>${body}</body></html>`;
const good = '<title>О платформе</title><meta name="description" content="Описание"><meta name="robots" content="index, follow"><link rel="canonical" href="https://unvrsm.ru/about">';

test("страница карты сайта: 200-страница с собственным canonical проходит", () => {
  assert.deepEqual(checkIndexablePage(page(good), "https://unvrsm.ru/about"), []);
});
test("страница карты сайта: чужой canonical, noindex, пустой H1 и hreflang останавливают выпуск", () => {
  assert.match(checkIndexablePage(page(good), "https://unvrsm.ru/blog").join(), /canonical/);
  assert.match(checkIndexablePage(page(good.replace("index, follow", "noindex")), "https://unvrsm.ru/about").join(), /noindex/);
  assert.match(checkIndexablePage(page(good, "<h1> </h1>"), "https://unvrsm.ru/about").join(), /H1/);
  assert.match(checkIndexablePage(page(good + '<link rel="alternate" hreflang="en" href="https://unvrsm.ru/en/about">'), "https://unvrsm.ru/about").join(), /hreflang/);
  assert.match(checkIndexablePage(page(good.replace("О платформе", "Страница не найдена")), "https://unvrsm.ru/about").join(), /404/);
});
test("кабинеты: нужен noindex и не должно быть canonical", () => {
  assert.deepEqual(checkClosedPage(page('<title>Вход</title><meta name="robots" content="noindex, nofollow">')), []);
  assert.match(checkClosedPage(page(good)).join(), /noindex/);
  assert.match(checkClosedPage(page('<meta name="robots" content="noindex"><link rel="canonical" href="https://unvrsm.ru/">')).join(), /canonical/);
});
test("адреса читаются из карты сайта", () => {
  assert.deepEqual(sitemapUrls("<urlset><url><loc>https://unvrsm.ru/</loc></url><url><loc> https://unvrsm.ru/blog </loc></url></urlset>"), ["https://unvrsm.ru/", "https://unvrsm.ru/blog"]);
});

test("карта не принимает HTML вместо XML и повторяющиеся адреса", () => {
  assert.throws(() => sitemapUrls("<html><body>502</body></html>"), /urlset/);
  assert.throws(() => sitemapUrls("<urlset><url><loc>https://unvrsm.ru/</loc></url><url><loc>https://unvrsm.ru/</loc></url></urlset>"), /повторяющиеся/);
});
