import { timingSafeEqual, createHash } from "node:crypto";

const digest = (value) => createHash("sha256").update(String(value)).digest();

export function passwordMatches(candidate, expected) {
  if (!candidate || !expected) return false;
  return timingSafeEqual(digest(candidate), digest(expected));
}

export function bearerToken(req) {
  const header = req.headers.authorization;
  return header && header.startsWith("Bearer ") ? header.slice(7) : null;
}
