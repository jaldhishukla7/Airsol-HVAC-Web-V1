import { AIRNOX } from "@content/airnox";
import { ARTICLES } from "@content/articles";
import { GUJARAT_CITIES, GUJARAT_HUB } from "@content/gujarat";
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
  const emails = SITE.emails.join(" / ");
  const address = LOCATIONS[0]?.addressLines.join(", ") ?? "Ahmedabad, Gujarat, India";

  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline} — ${SITE.positioning} based in ${SITE.city}, ${SITE.region}, ${SITE.country}, serving India, the UAE, the USA, and international markets.`,
    "",
    `${SITE.name} is an ${SITE.positioning} in ${SITE.city}, ${SITE.region}, ${SITE.country}. We manufacture HVAC ducting, Air Handling Units, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial blowers, air washers, dust collectors, sheet-metal components, HVAC accessories, biogas dehumidifiers and dryers, and AirnoX metal urban furniture, including OEM production to approved drawings, and we also install, commission and maintain HVAC systems.`,
    "",
    `- Website: ${SITE.url}/`,
    `- Email: ${emails}`,
    `- Phone: ${phones}`,
    `- Address: ${address}`,
    `- Certifications: ${SITE.certifications.value.join("; ")} (Udyam: UDYAM-GJ-01-0136632)`,
    `- Membership: ${SITE.memberships[0].label}`,
    `- Instagram: ${SITE.instagram.url}`,
    "",
    "## Core Pages",
    link("Home", "/", "HVAC manufacturer overview, equipment range, OEM & manufacturing capacity and client portfolio"),
    link("OEM & Manufacturing Capacity", "/manufacturing-capacity/", "22,000+ sq. ft. Ahmedabad facility, CNC laser, duct forming, welding machinery and OEM production"),
    link("Products", "/products/", "AHUs, HVAC ducting, blowers, air washers, TFA units, dust collectors, HEPA filtration, kitchen hoods, sheet-metal fabrication, HVAC accessories, biogas dryers, AirnoX"),
    link("HVAC services in Ahmedabad", "/services/", "HVAC design, installation, commissioning, ducting, ventilation, kitchen exhaust, cleanroom HVAC, fire safety & maintenance"),
    link("Industries", "/industries/", "Pharma, healthcare, chemical, textile, food processing, hospitality, commercial buildings and warehouses"),
    link("Projects", "/projects/", `${PROJECTS.length} healthcare, industrial, PSU, hospitality, and commercial client projects`),
    link("AirnoX Metal Urban Furniture", "/products/airnox/", AIRNOX.subtitle),
    link("Engineering Tools", "/tools/", "CFM/CMH converter, ACH airflow estimator, and kitchen exhaust calculator"),
    link("Engineering Blogs", "/blogs/", "Technical selection guides for AHUs, blowers, kitchen exhaust, and ACH"),
    link("HVAC Company in Gujarat", "/gujarat/", GUJARAT_HUB.summary),
    ...GUJARAT_CITIES.map((c) => link(`${c.name} HVAC`, `/gujarat/${c.slug}/`, c.summary)),
    link("International Supply", "/international/", "Custom-manufactured HVAC equipment from India for UAE, USA & global markets"),
    link("About Airsol", "/about/", "Company background, space, machinery and quality approach"),
    link("Request a Quote", "/request-a-quote/", "Submit equipment or HVAC project quote requests"),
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
