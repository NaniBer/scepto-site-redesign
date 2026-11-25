import contentData from "../../public/content.json";

export function newsSlug(item) {
  const base = item.slug || item.title || "";
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function newsPath(item) {
  return `/news/${newsSlug(item)}`;
}

// Saved content from before News existed has no `news` key; fall back to the seed file.
export function newsItems(content) {
  const items = Array.isArray(content?.news) ? content.news : contentData.news || [];
  return items
    .filter((item) => item?.title)
    .slice()
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

export function formatNewsDate(date) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function newsParagraphs(body) {
  return String(body || "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function youtubeEmbed(url) {
  const id = String(url || "").match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
