import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import { createImagesHandler } from "./lib/server/images.js";
import { createLocalImageStorage } from "./lib/server/local-images.js";

const CONTENT_FILE = join(process.cwd(), "public/content.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "scepto123";

function localApiPlugin() {
  return {
    name: "local-api",
    configureServer(server) {
      const imageHandler = createImagesHandler({
        storage: createLocalImageStorage(join(process.cwd(), "public/images/uploads")),
        getPassword: () => ADMIN_PASSWORD,
      });
      server.middlewares.use("/api/images", (req, res) => {
        req.query = Object.fromEntries(new URL(req.url, "http://localhost").searchParams);
        res.status = (code) => { res.statusCode = code; return res; };
        res.json = (body) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(body)); };
        res.send = (body) => res.end(body);
        if (req.method !== "POST") return imageHandler(req, res);
        let body = "";
        let tooLarge = false;
        req.on("data", (chunk) => {
          if (tooLarge) return;
          body += chunk;
          if (Buffer.byteLength(body) > 1200000) { tooLarge = true; body = ""; }
        });
        req.on("end", () => {
          if (tooLarge) return res.status(413).json({ error: "The image is too large." });
          try { req.body = JSON.parse(body); } catch { req.body = null; }
          return imageHandler(req, res);
        });
      });
      server.middlewares.use("/api/auth", (req, res, next) => {
        if (req.method !== "POST") return next();
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          const auth = req.headers.authorization;
          const token = auth && auth.startsWith("Bearer ") ? auth.slice(7) : null;
          if (token === ADMIN_PASSWORD) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ valid: true }));
          } else {
            res.statusCode = 401;
            res.end(JSON.stringify({ valid: false, error: "Invalid password" }));
          }
        });
      });

      server.middlewares.use("/api/content", (req, res, next) => {
        if (req.method === "GET") {
          try {
            const raw = readFileSync(CONTENT_FILE, "utf-8");
            res.setHeader("Content-Type", "application/json");
            res.end(raw);
          } catch {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: "Failed to read content" }));
          }
          return;
        }

        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk) => (body += chunk));
          req.on("end", () => {
            const auth = req.headers.authorization;
            if (!auth || auth.slice(7) !== ADMIN_PASSWORD) {
              res.statusCode = 401;
              res.end(JSON.stringify({ error: "Invalid password" }));
              return;
            }
            try {
              const parsed = JSON.parse(body);
              writeFileSync(CONTENT_FILE, JSON.stringify(parsed, null, 2));
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ success: true }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "Invalid body" }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  server: { port: 5173, host: true },
});
