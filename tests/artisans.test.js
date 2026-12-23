import test from "node:test";
import assert from "node:assert/strict";
import { artisans, categories, filterArtisans } from "../src/lib/artisans.js";

test("catalog contains uniquely identified sample artisans", () => {
  assert.ok(artisans.length >= 4);
  assert.equal(new Set(artisans.map((artisan) => artisan.id)).size, artisans.length);
});

test("category list contains All and each available craft category once", () => {
  assert.equal(categories[0], "All");
  assert.equal(new Set(categories).size, categories.length);
  assert.ok(categories.includes("Textiles"));
});

test("search is case-insensitive and ignores surrounding whitespace", () => {
  const result = filterArtisans(artisans, { query: "  RUPGANJ " });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "jamdani-weaver");
});

test("category filter returns only matching artisans", () => {
  const result = filterArtisans(artisans, { category: "Pottery" });
  assert.ok(result.length > 0);
  assert.ok(result.every((artisan) => artisan.category === "Pottery"));
});

test("search and category filters are applied together", () => {
  assert.equal(filterArtisans(artisans, { query: "textiles", category: "Pottery" }).length, 0);
});

test("empty search with All returns the complete catalog", () => {
  assert.deepEqual(filterArtisans(artisans, { query: " ", category: "All" }), artisans);
});
