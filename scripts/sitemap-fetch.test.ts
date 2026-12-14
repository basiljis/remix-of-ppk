/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchWithRetries, writeSitemapWhenAvailable } from "./sitemap-fetch";

test("502 вызывает три попытки с паузами по 5 секунд", async () => {
  let calls = 0; const waits: number[] = [];
  const failedFetch: typeof fetch = async () => { calls++; return new Response("", { status: 502 }); };
  assert.equal(await fetchWithRetries("https://example.org", {}, failedFetch, async ms => { waits.push(ms); }), null);
  assert.equal(calls, 3); assert.deepEqual(waits, [5000, 5000]);
});
test("при недоступности API прежняя карта сайта не перезаписывается", () => {
  const folder = mkdtempSync(join(tmpdir(), "universum-sitemap-")); const path = join(folder, "sitemap.xml");
  try { writeFileSync(path, "previous sitemap"); assert.equal(writeSitemapWhenAvailable(path, "empty sitemap", false), false); assert.equal(readFileSync(path, "utf8"), "previous sitemap"); }
  finally { rmSync(folder, { recursive: true, force: true }); }
});