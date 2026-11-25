import { Redis } from "@upstash/redis";
import { bearerToken, passwordMatches } from "../lib/server/password.js";

const KEY = "scepto_content";
const SEED_FILE = "public/content.json";

const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

async function getSeedData() {
  const fs = await import("fs/promises");
  const path = await import("path");
  const cwd = process.cwd();
  const filePath = path.join(cwd, SEED_FILE);
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      let data = null;
      if (redis) {
        data = await redis.get(KEY);
      }
      if (!data) {
        data = await getSeedData();
        if (redis) await redis.set(KEY, data);
      }
      return res.status(200).json(data);
    } catch (err) {
      return res.status(500).json({ error: "Content storage error" });
    }
  }

  if (req.method === "POST") {
    if (!bearerToken(req)) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    if (!passwordMatches(bearerToken(req), process.env.ADMIN_PASSWORD)) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return res.status(401).json({ error: "Invalid password" });
    }

    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ error: "Invalid body" });
    }

    if (!redis) {
      return res.status(500).json({ error: "Storage not configured — set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN" });
    }

    try {
      await redis.set(KEY, body);
      return res.status(200).json({ success: true });
    } catch (err) {
      return res.status(500).json({ error: "Content storage error" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}