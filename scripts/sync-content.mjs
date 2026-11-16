import { readFile, writeFile, mkdir } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { reconcileContent } from "../lib/content/reconcile.js";

const origin = "https://scepto-site.vercel.app";
const request = (path, options = {}) => fetch(origin + path, { ...options, signal: AbortSignal.timeout(30000) });
const getContent = async () => {
  const response = await request("/api/content");
  if (!response.ok) throw new Error(`Loading content failed (${response.status}).`);
  return response.json();
};
const desired = JSON.parse(await readFile("public/content.json", "utf8"));
const before = await getContent();
const after = reconcileContent(before, desired);
await mkdir("backups", { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
await writeFile(`backups/production-${stamp}-before.json`, JSON.stringify(before, null, 2));
await writeFile("backups/production-content-plan.json", JSON.stringify(after, null, 2));
console.log(`Plan: ${after.products.length} product lines, ${after.departments.length} departments, ${after.projects.sectors.reduce((count, sector) => count + sector.projects.length, 0)} projects.`);
if (process.argv.includes("--apply")) {
  const config = await readFile("vite.config.js", "utf8");
  const password = process.env.ADMIN_PASSWORD || config.match(/ADMIN_PASSWORD\s*=.*?\|\|\s*"([^"]+)"/)?.[1];
  if (!password) throw new Error("Set ADMIN_PASSWORD before applying content.");
  const login = await request("/api/auth", { method: "POST", headers: { Authorization: `Bearer ${password}` } });
  if (!login.ok) throw new Error("Production login failed; content was not changed.");
  const current = await getContent();
  if (!isDeepStrictEqual(current, before)) throw new Error("Production content changed while preparing the plan. Review the new content and retry.");
  const response = await request("/api/content", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${password}` }, body: JSON.stringify(after) });
  if (!response.ok) throw new Error(`Saving content failed (${response.status}).`);
  if (!isDeepStrictEqual(await getContent(), after)) throw new Error("Saved content did not match the plan. Inspect production before retrying.");
  console.log("Production synchronized; saved content verified against the plan.");
} else {
  console.log("Review backups/production-content-plan.json, then run with --apply.");
}
