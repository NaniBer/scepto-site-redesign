import { randomUUID } from "node:crypto";
import { bearerToken, passwordMatches } from "./password.js";

export const MAX_IMAGE_BYTES = 800 * 1024;
const ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function parseImageUpload(body) {
  if (!body || typeof body.data !== "string" || body.data.length > Math.ceil(MAX_IMAGE_BYTES / 3) * 4) {
    throw new Error("Choose an image smaller than 800 KB after processing.");
  }
  const buffer = Buffer.from(body.data, "base64");
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES || buffer.toString("base64") !== body.data) {
    throw new Error("The image could not be read. Choose another file.");
  }
  const signatures = {
    "image/jpeg": buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
    "image/png": buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
    "image/webp": buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP",
  };
  if (!Object.hasOwn(signatures, body.type) || !signatures[body.type]) throw new Error("Choose a JPG, PNG or WebP image.");
  return {
    buffer,
    type: body.type,
    name: String(body.name || "Uploaded image").replace(/[\x00-\x1f\x7f]/g, "").slice(0, 120),
  };
}

export function createImagesHandler({ storage, getPassword }) {
  return async function handler(req, res) {
    if (req.method === "GET") {
      const id = req.query?.id;
      if (id && (typeof id !== "string" || !ID_PATTERN.test(id))) {
        return res.status(400).json({ error: "Invalid image ID." });
      }
      try {
        if (!id) return res.status(200).json({ images: storage ? await storage.list() : [] });
        const image = storage && await storage.get(id);
        if (!image) return res.status(404).json({ error: "Image not found." });
        res.setHeader("Content-Type", image.type);
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        return res.status(200).send(image.buffer);
      } catch {
        return res.status(503).json({ error: "The image library is unavailable. Try again." });
      }
    }

    if (req.method === "POST") {
      const password = getPassword();
      if (!passwordMatches(bearerToken(req), password)) {
        return res.status(401).json({ error: "Please log in again before uploading." });
      }
      if (!storage) return res.status(503).json({ error: "Image storage is not configured." });
      let image;
      try {
        image = parseImageUpload(req.body);
      } catch (error) {
        return res.status(400).json({ error: error.message });
      }
      try {
        const saved = await storage.put({ ...image, id: randomUUID() });
        return res.status(201).json({ image: saved });
      } catch {
        return res.status(503).json({ error: "The image could not be uploaded. Try again." });
      }
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  };
}
