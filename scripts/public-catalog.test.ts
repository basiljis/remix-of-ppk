/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogPaths } from "./public-catalog";

test("в карту попадают только публичные записи с адресом", () => {
  assert.deepEqual(catalogPaths({ specialists: [{ id: "1", public_slug: "psychologist" }, { id: "2", public_slug: null }], organizations: [{ id: "3", public_slug: "school" }] }), ["/s/psychologist", "/o/school"]);
});
