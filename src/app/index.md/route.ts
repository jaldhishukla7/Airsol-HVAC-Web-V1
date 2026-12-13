import { INDUSTRIES } from "@content/industries";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS } from "@content/projects";
import { SERVICES } from "@content/services";
import { LOCATIONS, SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const link = (label: string, path: string, summary?: string) =>
  `- [${label}](${absoluteUrl(path)})${summary ? `: ${summary}` : ""}`;

export function GET() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const phones = SITE.phones.map((p) => p.display).join(" / ");
  const emails = SITE.emails.join(" / ");
  const address = LOCATIONS[0]?.addressLines.join(", ") ?? "Ahmedabad, Gujarat, India";

  const lines: string[] = [
    `# ${SITE.name} — ${SITE.positioning}`,
    "",
    `> **${SITE.tagline}**`,
    "",
    `${SITE.name} is an HVAC equipment and OEM manufacturer in Ahmedabad, Gujarat. We manufacture HVAC ducting, Air Handling Units, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial ventilation equipment, sheet-metal components and HVAC accessories in our own facility, and we also install, commission and maintain HVAC systems.`,
    "",
    "## OEM & Manufacturing Capacity",
    link("OEM & HVAC Manufacturing Capacity", "/manufacturing-capacity/", "22,000+ sq. ft. facility with 1.5 kW CNC laser cutting, shearing, bending, duct grooving, lock-forming, TDF flange, MIG, TIG, laser and spot welding"),
    "",
    "## Certifications & Industry Membership",
    ...SITE.certifications.value.map((c) => `- ${c}`),
    `- ${SITE.memberships[0].label}`,
    "",
    "## Equipment We Manufacture",
    ...PRODUCTS.map((p) => link(p.name, `/products/${p.slug}/`, p.summary)),
    ...PRODUCT_EXTRAS.map((p) => link(p.name, `${p.href}/`.replace(/\/+$/, "/"), p.summary)),
    "",
    "## HVAC Services in Ahmedabad",
    link("HVAC services in Ahmedabad", "/services/", "Design, installation, commissioning, ducting, ventilation, kitchen exhaust, cleanroom HVAC, fire safety and maintenance"),
    ...SERVICES.map((s) => link(s.name, `/services/${s.slug}/`, s.summary)),
    "",
    "## Industries We Work In",
    ...INDUSTRIES.map((i) => link(i.name, `/industries/${i.slug}/`, i.summary)),
    "",
    "## Engineering Methodology",
    "1. **Evaluate the application:** Start from process requirements, environment, and engineering standards.",
    "2. **Engineer the airflow:** Calculate airflow, static pressure, and filtration for efficient duty selection.",
    "3. **Manufacture in-house:** Build AHUs, ducting, hoods, and assemblies in our facility to approved drawings.",
    "4. **Install and commission:** Install, balance, measure airflow/pressure drops, and hand over readings.",
    "5. **Support after handover:** Planned maintenance and AMC contracts keep systems performing.",
    "",
    "## Engineering Tools",
    link("CFM & CMH Converter", "/tools/#converter", "Convert volume flow rates"),
    link("Air Changes per Hour (ACH)", "/tools/#ach", "Size room ventilation rate"),
    link("Kitchen Exhaust Estimator", "/tools/#kitchen", "Hood capture velocity estimate"),
    "",
    "## Featured Client Projects",
    ...featuredProjects.map((p) =>
      link(p.client, `/projects/${p.slug}/`, [p.subtitle, p.location].filter(Boolean).join(" — ") || undefined),
    ),
    "",
    `- [Browse all ${PROJECTS.length} projects](${absoluteUrl("/projects/")})`,
    `- [Request an engineering quote](${absoluteUrl("/request-a-quote/")})`,
    `- [LLM Site Index (llms.txt)](${absoluteUrl("/llms.txt")})`,
    "",
    "## Contact & Manufacturing Facility",
    `- **Email:** ${emails}`,
    `- **Phone:** ${phones}`,
    `- **Address:** ${address}`,
    `- **Instagram:** ${SITE.instagram.url}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
