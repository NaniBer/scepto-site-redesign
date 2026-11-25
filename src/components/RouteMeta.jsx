import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://scepto-site.vercel.app";

const DESCRIPTIONS = {
  "/": "Energy, water, and electromechanical solutions supplied, installed, and supported across Ethiopia. Sole JA Solar agent and authorized KSTAR dealer.",
  "/about": "Scepto Import PLC supplies and supports solar, power backup, water pumping and treatment equipment for businesses, institutions and homes across Ethiopia.",
  "/about/industries": "The sectors Scepto Import PLC powers: agriculture, banking and IT, industry and households across Ethiopia.",
  "/about/organizations": "Banks, hospitals, universities, manufacturers and institutions across Ethiopia that rely on Scepto Import PLC.",
  "/about/how-we-work": "How Scepto Import PLC takes a project from site assessment and design to installation and after-sales support.",
  "/about/departments": "The departments at Scepto Import PLC that handle sales, engineering, installation and after-sales service.",
  "/products": "Water pumps, UPS, solar, water filters, generators and more, supplied and supported by Scepto Import PLC in Ethiopia.",
  "/projects": "Selected projects delivered by Scepto Import PLC and the organizations we serve across Ethiopia.",
  "/news": "News, project updates, media features and announcements from Scepto Import PLC in Ethiopia.",
  "/contact": "Contact Scepto Import PLC in Addis Ababa for quotations, technical support and after-sales service.",
};

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export default function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const description =
      DESCRIPTIONS[path] ||
      (path.startsWith("/products/") ? DESCRIPTIONS["/products"] : path.startsWith("/news/") ? DESCRIPTIONS["/news"] : path.startsWith("/about/") ? DESCRIPTIONS["/about"] : DESCRIPTIONS["/"]);
    const url = `${SITE}${path === "/" ? "/" : path}`;
    const link = () => Object.assign(document.createElement("link"), { rel: "canonical" });
    setTag('link[rel="canonical"]', link, "href", url);
    document.head.querySelector('meta[name="description"]')?.setAttribute("content", description);
    const og = (property) => () => {
      const m = document.createElement("meta");
      m.setAttribute("property", property);
      return m;
    };
    setTag('meta[property="og:url"]', og("og:url"), "content", url);
    setTag('meta[property="og:description"]', og("og:description"), "content", description);
    const robots = () => Object.assign(document.createElement("meta"), { name: "robots" });
    setTag('meta[name="robots"]', robots, "content", path.startsWith("/admin") ? "noindex, nofollow" : "index, follow");
    const t = setTimeout(() => {
      setTag('meta[property="og:title"]', og("og:title"), "content", document.title);
    }, 0);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}
