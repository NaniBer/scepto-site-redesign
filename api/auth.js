export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const auth = req.headers.authorization;
  const token = auth && auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (token && token === process.env.ADMIN_PASSWORD) {
    return res.status(200).json({ valid: true });
  }

  return res.status(401).json({ valid: false, error: "Invalid password" });
}