import test from "node:test";
import assert from "node:assert/strict";
import { move, photoLayout, filename } from "../app/tools/pdf-studio/model.ts";

test("reorder preserves the undo snapshot and guards boundaries", () => {
  const pages = ["a", "b", "c"];
  assert.deepEqual(move(pages, 0, 2), ["b", "c", "a"]);
  assert.deepEqual(move(pages, 2, 0), ["c", "a", "b"]);
  assert.equal(move(pages, 0, -1), pages);
  assert.deepEqual(pages, ["a", "b", "c"]);
});
test("photo placement preserves aspect and margins", () => {
  for (const paper of ["A4", "Letter"]) {
    for (const [width, height] of [
      [200, 300],
      [600, 100],
      [120, 120],
    ]) {
      const fit = photoLayout(width, height, paper);
      assert.ok(Math.abs(fit.width / fit.height - width / height) < 1e-6);
      assert.ok(fit.x >= 23.99 && fit.y >= 23.99);
      assert.equal(fit.w > fit.h, width > height);
    }
  }
  assert.deepEqual(photoLayout(400, 200, "Photo"), {
    width: 400,
    height: 200,
    x: 0,
    y: 0,
    w: 400,
    h: 200,
  });
});
test("export filename handles empty names and existing extensions", () => {
  assert.equal(filename(" Trip:1.PDF "), "Trip-1.pdf");
  assert.equal(filename("  "), "document.pdf");
});
