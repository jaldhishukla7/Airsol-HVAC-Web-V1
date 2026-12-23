import type { MetadataRoute } from "next";
import { ARTICLES } from "@content/articles";
import { GUJARAT_CITIES } from "@content/gujarat";
import { INDUSTRIES } from "@content/industries";
import { PRODUCTS } from "@content/products";
import { PROJECTS } from "@content/projects";
import { SERVICES } from "@content/services";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Last meaningful modification dates (YYYY-MM-DD) verified against repository
 * history and page/content updates.
 */
const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-12-13",
  "/manufacturing-capacity": "2026-12-13",
  "/products": "2026-12-13",
  "/products/airnox": "2026-12-02",
  "/services": "2026-12-13",
  "/industries": "2026-12-13",
  "/projects": "2026-12-10",
  "/international": "2026-12-13",
  "/gujarat": "2026-12-23",
  "/blogs": "2026-11-23",
  "/tools": "2026-11-18",
  "/about": "2026-12-13",
  "/contact": "2026-12-02",
  "/request-a-quote": "2026-12-13",
  "/privacy-policy": "2026-12-13",
  "/terms": "2026-11-18",
};

const PROJECTS_DEC10 = new Set([
  "brussels-laboratories",
  "apollo-cvhf",
  "namostu-te-hospitals",
  "highly-electrical-appliance",
  "cropnosys-india",
  "gujarat-fluorochemicals-gfl2",
  "aia-engineering",
  "ongc-mehsana",
  "sai-gandhinagar",
  "club-mahindra",
  "one8",
  "the-secret-kitchen",
  "kensville-golf-country-club",
  "ninis-kitchen",
  "kiwa-by-rustic-rays",
  "papa-louies-pizza",
  "us-pizza",
  "torritos",
  "adani-shantigram",
  "modern-group-uganda",
]);

const PROJECTS_DEC03 = new Set([
  "indian-oil",
  "government-of-gujarat",
  "gandhinagar-municipal-corporation",
  "irctc",
  "niro-by-ninis",
  "hotel-saffron",
]);

const ARTICLE_LASTMOD: Record<string, string> = {
  "commercial-kitchen-exhaust-cfm-calculation": "2026-11-23",
  "how-to-select-centrifugal-blower": "2026-11-23",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: {
    path: string;
    lastModified: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }[] = Object.entries(PAGE_LASTMOD).map(([path, lastModified]) => ({
    path,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length === 2 ? 0.8 : 0.6,
  }));

  const productEntries = PRODUCTS.map((p) => ({
    path: `/products/${p.slug}`,
    lastModified: p.slug.startsWith("biogas-") ? "2026-12-10" : "2026-12-13",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const serviceEntries = SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    lastModified: "2026-12-13",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const industryEntries = INDUSTRIES.map((i) => ({
    path: `/industries/${i.slug}`,
    lastModified: i.slug === "manufacturing" ? "2026-12-13" : "2026-11-18",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const articleEntries = ARTICLES.map((a) => ({
    path: `/blogs/${a.slug}`,
    lastModified: ARTICLE_LASTMOD[a.slug] ?? a.date,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectEntries = PROJECTS.map((p) => ({
    path: `/projects/${p.slug}`,
    lastModified: PROJECTS_DEC10.has(p.slug) ? "2026-12-10" : PROJECTS_DEC03.has(p.slug) ? "2026-12-03" : "2026-12-02",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const gujaratEntries = GUJARAT_CITIES.map((c) => ({
    path: `/gujarat/${c.slug}`,
    lastModified: "2026-12-23",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const withTrailingSlash = (p: string) => (p === "/" ? "/" : p.endsWith("/") ? p : `${p}/`);

  return [
    ...staticEntries,
    ...productEntries,
    ...serviceEntries,
    ...industryEntries,
    ...gujaratEntries,
    ...articleEntries,
    ...projectEntries,
  ].map(
    ({ path, lastModified, changeFrequency, priority }) => ({
      url: absoluteUrl(withTrailingSlash(path)),
      lastModified,
      changeFrequency,
      priority,
    }),
  );
}
