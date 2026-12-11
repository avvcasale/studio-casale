import assert from "node:assert/strict";
import test from "node:test";
import { ADMIN_PAGE_SIZE, parsePageNumber } from "../src/lib/pagination";

test("uses a bounded default page size", () => {
  assert.equal(ADMIN_PAGE_SIZE, 20);
});

test("accepts positive integer page numbers", () => {
  assert.equal(parsePageNumber("1"), 1);
  assert.equal(parsePageNumber("27"), 27);
});

test("falls back to the first page for invalid or unsafe input", () => {
  for (const value of [undefined, ["2"], "0", "-1", "1.5", "abc", "9".repeat(40)]) {
    assert.equal(parsePageNumber(value), 1);
  }
});
