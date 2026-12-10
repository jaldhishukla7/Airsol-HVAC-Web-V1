import { AIRNOX } from "@content/airnox";
import { ARTICLES } from "@content/articles";
import { INDUSTRIES } from "@content/industries";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS } from "@content/projects";
import { SERVICES } from "@content/services";
import { LOCATIONS, SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const link = (label: string, path: string, note?: string) =>
  `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

export function GET() {
  const phones = SITE.phones.map((p) => p.display).join(" / ");
  const address = LOCATIONS[0]?.addressLines.join(", ") ?? "Ahmedabad, Gujarat, India";

  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline} — ${SITE.positioning} based in ${SITE.city}, ${SITE.region}, ${SITE.country}, serving India, the UAE, the USA, and international markets.`,
    "",
    `${SITE.name} designs, fabricates, installs, and commissions custom HVAC equipment, cleanrooms, industrial ventilation, commercial kitchen exhaust systems, biogas dehumidifiers and dryers, fire safety systems, and AirnoX metal urban furniture.`,
    "",
    `- Website: ${SITE.url}/`,
    `- Email: ${SITE.email}`,
    `- Phone: ${phones}`,
    `- Address: ${address}`,
    `- Instagram: ${SITE.instagram.url}`,
    "",
    "## Core Pages",
    link("Home", "/", "Company overview, capabilities, engineered equipment, and client portfolio"),
    link("Products", "/products/", "Full HVAC, Biogas Dehumidifiers & Dryers, and AirnoX catalog"),
    link("Services", "/services/", "Turnkey design, installation, commissioning, fire safety & AMC"),
    link("Industries", "/industries/", "Sector-specific HVAC & ventilation engineering"),
    link("Projects", "/projects/", `${PROJECTS.length} healthcare, industrial, PSU, hospitality, and commercial client projects`),
    link("AirnoX Metal Urban Furniture", "/products/airnox/", AIRNOX.subtitle),
    link("Engineering Tools", "/tools/", "CFM/CMH converter, ACH airflow estimator, and kitchen exhaust calculator"),
    link("Engineering Blogs", "/blogs/", "Technical selection guides for AHUs, blowers, kitchen exhaust, and ACH"),
    link("International Supply", "/international/", "Export manufacturing and project support across India, UAE, USA & global markets"),
    link("About Airsol", "/about/", "Company background, partnership profile, and manufacturing approach"),
    link("Request a Quote", "/request-a-quote/", "Submit project airflow, filtration, equipment, or biogas drying requirements"),
    link("Contact", "/contact/", "Ahmedabad head office, manufacturing plant location, phones, and map"),
    "",
    "## Products",
    ...PRODUCTS.map((p) => link(p.name, `/products/${p.slug}/`, p.summary)),
    ...PRODUCT_EXTRAS.map((p) => link(p.name, `${p.href}/`.replace(/\/+$/, "/"), p.summary)),
    "",
    "## Engineering Services",
    ...SERVICES.map((s) => link(s.name, `/services/${s.slug}/`, s.summary)),
    "",
    "## Industries",
    ...INDUSTRIES.map((i) => link(i.name, `/industries/${i.slug}/`, i.summary)),
    "",
    "## Technical Guides",
    ...ARTICLES.map((a) => link(a.title, `/blogs/${a.slug}/`, a.description)),
    "",
    "## Client Projects",
    ...PROJECTS.map((p) =>
      link(p.client, `/projects/${p.slug}/`, [p.subtitle, p.location].filter(Boolean).join(" — ") || undefined),
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
