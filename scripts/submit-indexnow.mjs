#!/usr/bin/env node
/**
 * Submits all URLs from out/sitemap.xml (or live sitemap.xml) to IndexNow.
 * Usage:
 *   npm run indexnow
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

const HOST = "www.airsolhvac.com";
const KEY = "4f8e2c9a1b7d4e6a9c3f8b2d5a7e1c40";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(process.cwd(), "out", "sitemap.xml");

async function getUrls() {
  let xml;
  try {
    xml = await readFile(SITEMAP_PATH, "utf8");
  } catch {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) throw new Error(`Failed to fetch sitemap.xml: ${res.status}`);
    xml = await res.text();
  }
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const urlList = await getUrls();
if (!urlList.length) {
  console.error("No URLs found in sitemap.xml.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow submitted ${urlList.length} URLs -> HTTP ${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
