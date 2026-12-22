import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/content";
import { DATA_UPDATED } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "heists", "plan", "items", "weapons", "gear", "vehicles", "keys", "cargo", "collections", "specials", "map", "base", "route", "wipe", "grow", "calc", "scout", "players", "guides", "glossary", "faq", "news", "search", "about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...GUIDES.map((g) => `guides/${g.slug}`)].map((p) => ({ url: `${SITE_URL}/${p}`, lastModified: DATA_UPDATED }));
}
