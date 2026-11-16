import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createImagesHandler, MAX_IMAGE_BYTES, parseImageUpload } from "../lib/server/images.js";
import { createLocalImageStorage } from "../lib/server/local-images.js";
import { createRedisImageStorage } from "../lib/server/redis-images.js";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6iWQAAAAASUVORK5CYII=", "base64");
const payload = { data: PNG.toString("base64"), type: "image/png", name: "Photo.png" };

async function request(handler, options) {
  const result = { headers: {}, code: 200 };
  const res = {
    status(code) { result.code = code; return this; },
    setHeader(name, value) { result.headers[name] = value; },
    json(body) { result.body = body; return result; },
    send(body) { result.body = body; return result; },
  };
  await handler({ method: "GET", query: {}, headers: {}, ...options }, res);
  return result;
}

test("uploads require authorization before storage is touched", async () => {
  let called = false;
  const handler = createImagesHandler({ getPassword: () => "review-password", storage: { put() { called = true; } } });
  for (const authorization of [undefined, "Bearer incorrect", "review-password"]) {
    const response = await request(handler, { method: "POST", headers: { authorization }, body: payload });
    assert.equal(response.code, 401);
  }
  assert.equal(called, false);
});

test("rejects invalid, disguised and oversized uploads", () => {
  for (const body of [null, { ...payload, data: "not base64" }, { ...payload, type: "image/jpeg" }, { ...payload, type: "image/svg+xml" }, { ...payload, type: "__proto__" }, { ...payload, data: Buffer.alloc(MAX_IMAGE_BYTES + 1).toString("base64") }]) {
    assert.throws(() => parseImageUpload(body));
  }
  assert.deepEqual(parseImageUpload(payload).buffer, PNG);
});

test("local uploads persist across restarts, stay separate and can be retrieved", async () => {
  const directory = await mkdtemp(join(tmpdir(), "scepto-images-test-"));
  try {
    const handler = createImagesHandler({ storage: createLocalImageStorage(directory), getPassword: () => "review-password" });
    const uploaded = await Promise.all(["First.png", "Second.png"].map((name) => request(handler, {
      method: "POST", headers: { authorization: "Bearer review-password" }, body: { ...payload, name },
    })));
    assert.ok(uploaded.every((response) => response.code === 201));
    assert.notEqual(uploaded[0].body.image.src, uploaded[1].body.image.src);
    const restarted = createImagesHandler({ storage: createLocalImageStorage(directory), getPassword: () => "review-password" });
    const library = await request(restarted, {});
    assert.equal(library.body.images.length, 2);
    assert.ok(library.body.images.every((image) => !Object.hasOwn(image, "data")));
    for (const response of uploaded) {
      const image = await request(restarted, { query: { id: response.body.image.id } });
      assert.equal(image.code, 200);
      assert.equal(image.headers["Content-Type"], "image/png");
      assert.equal(image.headers["X-Content-Type-Options"], "nosniff");
      assert.match(image.headers["Cache-Control"], /immutable/);
      assert.deepEqual(image.body, PNG);
    }
    assert.equal((await request(restarted, { query: { id: "../content.json" } })).code, 400);
    assert.equal((await request(restarted, { query: { id: "e736cace-8384-4b52-85bb-bb43d0aebf15" } })).code, 404);
    assert.equal((await request(restarted, { method: "DELETE" })).code, 405);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("Redis image storage keeps binaries outside content and preserves concurrent library entries", async () => {
  const values = new Map([["scepto_content", { blurb: "Unchanged" }]]);
  const redis = {
    async set(key, value) { values.set(key, value); },
    async get(key) { return values.get(key); },
    async lpush(key, value) { values.set(key, [value, ...(values.get(key) || [])]); },
    async lrange(key) { return values.get(key) || []; },
  };
  const storage = createRedisImageStorage(redis);
  const handler = createImagesHandler({ storage, getPassword: () => "review-password" });
  const responses = await Promise.all([1, 2].map(() => request(handler, { method: "POST", headers: { authorization: "Bearer review-password" }, body: payload })));
  assert.deepEqual(values.get("scepto_content"), { blurb: "Unchanged" });
  assert.equal((await storage.list()).length, 2);
  for (const response of responses) {
    assert.match(response.body.image.src, /^\/api\/images\?id=/);
    const restored = await storage.get(response.body.image.id);
    assert.deepEqual(restored.buffer, PNG);
  }
});

test("storage outages return actionable errors without claiming success", async () => {
  const headers = { authorization: "Bearer review-password" };
  const missing = createImagesHandler({ storage: null, getPassword: () => "review-password" });
  assert.equal((await request(missing, { method: "POST", headers, body: payload })).code, 503);
  const failing = createImagesHandler({ storage: { async put() { throw new Error("Private storage details"); }, async list() { throw new Error(); } }, getPassword: () => "review-password" });
  const response = await request(failing, { method: "POST", headers, body: payload });
  assert.equal(response.code, 503);
  assert.doesNotMatch(response.body.error, /Private/);
  assert.equal((await request(failing, {})).code, 503);
});
