import { bearerToken, passwordMatches } from "../lib/server/password.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (passwordMatches(bearerToken(req), process.env.ADMIN_PASSWORD)) {
    return res.status(200).json({ valid: true });
  }

  await new Promise((resolve) => setTimeout(resolve, 800));
  return res.status(401).json({ valid: false, error: "Invalid password" });
}
