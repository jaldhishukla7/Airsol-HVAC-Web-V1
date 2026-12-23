import type { DetailPage, Faq } from "@content/types";
import { SITE, absoluteUrl } from "@/lib/site";

/**
 * Structured data helpers. Only facts from SITE are used. No ratings,
 * reviews, prices or certifications are emitted.
 */

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const AREA_SERVED_NAMES = SITE.markets.slice(0, 3);

function toIsoDate(value: string): string {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
  return m ? `${m[3]}-${m[2]}-${m[1]}` : value;
}

export function organizationSchema() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: absoluteUrl("/images/airsol-logo.webp"),
    slogan: SITE.tagline,
    description: `${SITE.name} is an ${SITE.positioning} serving India, the UAE, the USA and other international markets.`,
    email: SITE.emails,
    telephone: SITE.phone.tel,
    areaServed: SITE.markets.slice(0, 3).map((name) => ({ "@type": "Country", name })),
    contactPoint: SITE.phones.map((p, idx) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.emails[idx] ?? SITE.email,
      telephone: p.tel,
      availableLanguage: ["English", "Hindi", "Gujarati"],
    })),
  };
  // The full street address is only published once the client confirms it.
  // TODO_CONFIRM: set SITE.address.confirmed = true in src/lib/site.ts.
  if (SITE.address.confirmed) {
    org.address = { "@type": "PostalAddress", ...SITE.address.value };
  } else {
    org.address = {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.countryCode,
    };
  }
  if (SITE.foundedYear.confirmed) org.foundingDate = String(SITE.foundedYear.value);
  if (SITE.social.confirmed && SITE.social.value.length) org.sameAs = SITE.social.value.map((s) => s.href);
  if (SITE.memberships.length) {
    org.memberOf = SITE.memberships.map((m) => ({
      "@type": "Organization",
      name: `${m.name} (${m.fullName})`,
    }));
  }
  if (SITE.certifications.confirmed && SITE.certifications.details.length) {
    org.hasCertification = SITE.certifications.details.map((cert) => ({
      "@type": "Certification",
      name: cert.name,
      certificationIdentification: cert.certificateNumber,
      issuedBy: {
        "@type": "Organization",
        name: cert.issuingBody,
      },
      ...("initialRegistration" in cert ? { validFrom: toIsoDate(cert.initialRegistration) } : {}),
      ...("validUntil" in cert ? { expires: toIsoDate(cert.validUntil) } : {}),
    }));
  }
  return org;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": ORG_ID },
  };
}

export function hvacBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${SITE.url}/#hvac-business`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    image: absoluteUrl("/images/airsol-logo.webp"),
    email: SITE.emails,
    telephone: SITE.phone.tel,
    address: SITE.address.confirmed
      ? { "@type": "PostalAddress", ...SITE.address.value }
      : {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: SITE.countryCode,
        },
    ...(SITE.mapUrl.confirmed ? { hasMap: SITE.mapUrl.value } : {}),
    areaServed: AREA_SERVED_NAMES,
    parentOrganization: { "@id": ORG_ID },
  };
}

export function webPageSchema({ path, name, description }: { path: string; name: string; description: string }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function itemListSchema({ name, items }: { name: string; items: { name: string; href: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.href),
    })),
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSummarySchema(s: { name: string; serviceType?: string; description: string; href: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType ?? s.name,
    description: s.description,
    url: absoluteUrl(s.href),
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED_NAMES,
  };
}

export function serviceSchema(s: DetailPage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    areaServed: AREA_SERVED_NAMES.map((name) => ({ "@type": "Country", name })),
  };
}

/** Product schema without offers: the equipment is custom-quoted, so no price is published. */
export function productSummarySchema(p: {
  name: string;
  description: string;
  href: string;
  category?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.href),
    category: p.category ?? "HVAC equipment",
    brand: { "@type": "Brand", name: SITE.shortName },
    manufacturer: { "@id": ORG_ID },
    ...(p.image ? { image: absoluteUrl(p.image) } : {}),
  };
}

export function productSchema(p: DetailPage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.metaDescription,
    url: absoluteUrl(path),
    category: "HVAC equipment",
    brand: { "@type": "Brand", name: SITE.shortName },
    manufacturer: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    ...(p.image ? { image: absoluteUrl(p.image.src) } : {}),
  };
}

export function webApplicationSchema({
  path = "/tools",
  name = "Airsol HVAC Engineering Calculators",
  description = "Preliminary online HVAC calculators for CFM to CMH conversion, air changes per hour (ACH) airflow sizing, and commercial kitchen hood exhaust estimation.",
}: { path?: string; name?: string; description?: string } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: absoluteUrl(path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    description,
    provider: { "@id": ORG_ID },
  };
}

export function articleSchema(a: { title: string; description: string; date: string; slug: string; topic?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    ...(a.topic ? { articleSection: a.topic } : {}),
    datePublished: a.date,
    dateModified: a.date,
    url: absoluteUrl(`/blogs/${a.slug}`),
    author: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    publisher: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
  };
}
