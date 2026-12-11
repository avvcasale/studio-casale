import assert from "node:assert/strict";
import test from "node:test";
import { parseSentenza } from "../src/lib/sentenze-form";

function form(values: Record<string, string>) {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    data.append(key, value);
  });
  return data;
}

const validFields = {
  title: "Sentenza di prova",
  slug: "sentenza-di-prova",
  referendum: "Cassazione",
  category: "Diritto civile",
  date: "2026-02-28",
  highlight: "Sintesi",
  comment: "",
};

test("validates calendar dates and normalizes plain text into paragraphs", () => {
  const invalidDate = parseSentenza(
    form({ ...validFields, date: "2026-02-31" }),
  );
  assert.equal("error" in invalidDate, true);

  const parsed = parseSentenza(
    form({ ...validFields, comment: "Primo paragrafo.\n\nSecondo paragrafo." }),
  );
  assert.equal("data" in parsed, true);
  if (!("data" in parsed)) return;
  assert.equal(Array.isArray(parsed.data.comment), true);
  assert.equal((parsed.data.comment as Array<{ children: Array<{ text: string }> }>)[1]?.children[0]?.text, "Secondo paragrafo.");
});
