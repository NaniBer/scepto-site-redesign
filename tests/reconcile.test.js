import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { reconcileContent } from "../lib/content/reconcile.js";

const desired = JSON.parse(await readFile(new URL("../public/content.json", import.meta.url), "utf8"));
const baseline = JSON.parse(await readFile(new URL("../backups/production-content-2026-10-06-before.json", import.meta.url), "utf8"));

test("reconciles old live content while preserving image choices and unrelated edits", () => {
  const live = structuredClone(baseline);
  live.products[0].img = "/api/images?id=custom-panel";
  live.partners[0].logo = "/api/images?id=custom-logo";
  live.images = { logo: "/api/images?id=company-logo" };
  live.contact.email = "custom@example.com";
  live.heroSlides = [{ src: "/api/images?id=custom-slide", alt: "Custom slide" }];
  live.extraField = { keep: true };
  const before = structuredClone(live);
  const result = reconcileContent(live, desired);
  assert.equal(result.products.length, 13);
  assert.equal(result.products.find((p) => p.id === "ja-solar-modules").img, live.products[0].img);
  assert.equal(result.partners.find((p) => p.name === "JA Solar").logo, live.partners[0].logo);
  assert.deepEqual(result.images, live.images);
  assert.deepEqual(result.heroSlides, live.heroSlides);
  assert.equal(result.contact.email, live.contact.email);
  assert.equal(result.contact.landline, "+251 116 29 2176");
  assert.deepEqual(result.extraField, live.extraField);
  assert.deepEqual(result.departments.map((p) => p.name), desired.departments.map((p) => p.name));
  assert.ok(result.clients && result.projects);
  assert.deepEqual(live, before);
});

test("reconciliation is repeatable and keeps additional live catalogue entries", () => {
  const first = reconcileContent(baseline, desired);
  assert.deepEqual(reconcileContent(first, desired), first);
  const live = structuredClone(first);
  live.products.push({ id: "custom", title: "Custom offering", img: "/custom.jpg", tags: [] });
  live.projects.intro = "An edited introduction";
  const result = reconcileContent(live, desired);
  assert.equal(result.products.at(-1).id, "custom");
  assert.equal(result.products.at(-1).num, "14");
  assert.equal(result.projects.intro, live.projects.intro);
});
