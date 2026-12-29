import test from "node:test";
import assert from "node:assert/strict";
import { parsePages } from "../app/tools/pdf-split/pages.ts";
import { tools, matchesTool } from "../app/tools-data.ts";

test("page selections retain source order and skip duplicates", () => {
  assert.deepEqual(parsePages("5, 1 - 3, 3-4", 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(parsePages("1-1", 1), [1]);
});

test("invalid ranges never silently produce a partial export", () => {
  for (const input of ["", "0", "1, 6", "4-2", "1-9", "3.5", "3,", "1e0", "1-"]) {
    assert.deepEqual(parsePages(input, 5), [], input);
  }
});

test("search combines words in any order across name and category", () => {
  assert.deepEqual(
    tools.filter((t) => matchesTool(t, " PDF   split documents ")).map((t) => t.slug),
    ["pdf-split"],
  );
  assert.equal(tools.filter((t) => matchesTool(t, "")).length, tools.length);
});
