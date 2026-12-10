import { AIRNOX } from "@content/airnox";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS, SECTORS } from "@content/projects";
import { SERVICES } from "@content/services";
import { PROJECT_TYPES } from "@content/types";
import { LOCATIONS, SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    company: {
      name: SITE.name,
      legalName: SITE.legalName,
      legalForm: SITE.legalForm,
      positioning: SITE.positioning,
      tagline: SITE.tagline,
      url: SITE.url,
      email: SITE.email,
      phones: SITE.phones.map((p) => ({ display: p.display, tel: p.tel })),
      instagram: SITE.instagram.url,
      markets: SITE.markets,
      locations: LOCATIONS.map((loc) => ({
        id: loc.id,
        label: loc.label,
        role: loc.role,
        address: loc.addressLines.join(", "),
        mapUrl: loc.mapUrl,
      })),
    },
    services: SERVICES.map((s) => ({
      slug: s.slug,
      name: s.name,
      short: s.short,
      summary: s.summary,
      quoteProjectType: s.quoteProjectType,
      specs: s.specs,
      selectionInputs: s.selectionInputs,
      applications: s.applications,
      faqs: s.faqs,
      url: `/services/${s.slug}`,
    })),
    products: [
      ...PRODUCTS.map((p) => ({
        slug: p.slug,
        name: p.name,
        short: p.short,
        summary: p.summary,
        quoteProjectType: p.quoteProjectType,
        url: `/products/${p.slug}`,
      })),
      ...PRODUCT_EXTRAS.map((p) => ({
        name: p.name,
        summary: p.summary,
        url: p.href,
      })),
      {
        slug: "airnox",
        name: AIRNOX.brand,
        summary: AIRNOX.heroSummary,
        url: "/products/airnox",
      },
    ],
    projectTypes: PROJECT_TYPES.map((pt) => ({ value: pt.value, label: pt.label })),
    sectors: SECTORS.map((s) => ({ id: s.id, label: s.label })),
    projects: PROJECTS.map((p) => ({
      slug: p.slug,
      client: p.client,
      sector: p.sector,
      subtitle: p.subtitle ?? null,
      location: p.location ?? null,
      year: p.year ?? null,
      overview: p.overview,
      scope: p.scope ?? [],
      equipment: p.equipment ?? [],
      designCriteria: p.designCriteria ?? [],
      outcome: p.outcome ?? null,
      url: `/projects/${p.slug}`,
    })),
  });
}
