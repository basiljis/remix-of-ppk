/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_BUILD_SUPABASE_URL, getBuildSupabaseUrl } from "./build-api";

test("сборка не использует браузерный API-прокси", () => {
  assert.equal(
    getBuildSupabaseUrl({ VITE_SUPABASE_URL: "https://api.unvrsm.ru" }),
    DEFAULT_BUILD_SUPABASE_URL,
  );
});

test("отдельный адрес Supabase для сборки можно переопределить", () => {
  assert.equal(
    getBuildSupabaseUrl({ SUPABASE_BUILD_URL: "https://build.example.org/" }),
    "https://build.example.org",
  );
});
