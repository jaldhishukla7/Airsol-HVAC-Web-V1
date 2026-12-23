/**
 * Airsol HVAC Industry – single source of truth for company facts.
 *
 * Every value the client still has to verify is wrapped in `todo()` and
 * carries `confirmed: false`. Search the codebase for "TODO_CONFIRM" to
 * find them all. Flip `confirmed` to `true` once the client signs off;
 * some values (e.g. the street address in JSON-LD) are only published
 * after confirmation.
 */

export type Confirmable<T> = {
  value: T;
  confirmed: boolean;
  /** Where the current value came from, so the client knows what to check. */
  note: string;
};

const todo = <T>(value: T, note: string): Confirmable<T> => ({
  value,
  confirmed: false, // TODO_CONFIRM
  note,
});

/**
 * TODO_CONFIRM: confirmed quotation response time SLA.
 * Left empty by default so unconfirmed response times are not shown.
 */
export const QUOTE_RESPONSE_TIME = "";

export const SITE = {
  name: "Airsol HVAC Industry",
  legalName: "Airsol HVAC Industry",
  shortName: "Airsol",
  tagline: "Redefine Air for Greener Tomorrow",
  positioning: "HVAC Equipment & OEM Manufacturer",
  url: "https://www.airsolhvac.com",
  email: "sales@airsolhvac.com",
  emails: ["sales@airsolhvac.com", "airsolhvac@gmail.com"],
  /** Primary number: used for WhatsApp and the header call button. */
  phone: {
    display: "+91 81418 48212",
    tel: "+918141848212",
    whatsapp: "918141848212",
  },
  /** All public numbers. Contact names are from the previous website's contact page. */
  phones: [
    { display: "+91 81418 48212", tel: "+918141848212", whatsapp: "918141848212" },
    { display: "+91 79905 44540", tel: "+917990544540", whatsapp: "917990544540" },
  ],
  city: "Ahmedabad",
  locality: "Odhav",
  region: "Gujarat",
  country: "India",
  countryCode: "IN",

  /** Confirmed address from client. */
  address: {
    value: {
      streetAddress: "Road B Line 5, Plot No. 38/3, Odhav Road, Odhav Industrial Estate",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382415",
      addressCountry: "IN",
    },
    confirmed: true,
    note: "Confirmed address provided by client.",
  },

  /** TODO_CONFIRM: the old About page says "Founded in 2019". */
  foundedYear: todo(2019, "Old About page states 2019. Confirm the year the firm started."),

  /** Google Maps link for confirmed address. */
  mapUrl: {
    value:
      "https://www.google.com/maps/search/?api=1&query=Road+B+Line+5%2C+Plot+No.+38%2F3%2C+Odhav+Road%2C+Odhav+Industrial+Estate%2C+Ahmedabad%2C+Gujarat+382415",
    confirmed: true,
    note: "Google Maps query matching the confirmed address.",
  },

  /** TODO_CONFIRM: hours shown on the old website. */
  hours: todo("Monday to Saturday, 9:00 AM to 6:00 PM. Sunday closed.", "Hours from the old website."),

  certifications: {
    confirmed: true as const,
    note: "Verified from ISO 9001:2015 and MSME ZED Bronze certificates.",
    value: [
      "ISO 9001:2015 Certified (Certificate No. VW26120097)",
      "MSME Sustainable (ZED) Bronze Certified (Certificate No. 07092025_582819)",
    ],
    details: [
      {
        name: "ISO 9001:2015 Quality Management System",
        certificateNumber: "VW26120097",
        issuingBody: "Vatsin World Services Private Limited",
        accreditation: "IAF / KAB (KAB-QC-90)",
        initialRegistration: "10-12-2026",
        validUntil: "09-12-2029",
        scope:
          "Design, engineering, manufacturing, fabrication, supply, installation, testing, commissioning and maintenance of HVAC systems, air handling units (AHUs), HVAC ducting, ventilation systems, air filtration systems, cleanroom solutions, industrial blowers, dust collection systems, commercial kitchen exhaust systems and associated HVAC accessories including fire safety systems, MS/SS/GI fabrication works, metal furniture, dustbin and other similar metal fabricated products.",
      },
      {
        name: "MSME Sustainable (ZED) Bronze Certification",
        certificateNumber: "07092025_582819",
        issuingBody: "Ministry of Micro, Small & Medium Enterprises (MSME), Government of India",
        udyamNumber: "UDYAM-GJ-01-0136632",
        nicCode: "25 - Manufacture of fabricated metal products, except machinery and equipment",
        issuedOn: "September 7, 2025",
        validity: "Three years from the date of issue",
      },
    ],
  },

  memberships: [
    {
      name: "ISHRAE",
      fullName: "Indian Society of Heating, Refrigerating and Air Conditioning Engineers",
      label: "Member of ISHRAE (the Indian Society of Heating, Refrigerating and Air Conditioning Engineers)",
    },
  ] as const,

  /** TODO_CONFIRM: add profile URLs the firm actually owns. */
  instagram: {
    handle: "@airsol.hvac",
    url: "https://www.instagram.com/airsol.hvac/",
  },
  social: {
    value: [{ label: "Instagram", href: "https://www.instagram.com/airsol.hvac/" }],
    confirmed: true,
    note: "Official Instagram profile (@airsol.hvac).",
  },

  markets: ["India", "UAE", "USA", "Other international markets"],
} as const;

export type Location = {
  id: string;
  /** Short label, e.g. "India". */
  label: string;
  role: string;
  addressLines: string[];
  /** Google Maps embed URL (Share → Embed a map → copy the src). */
  mapEmbed?: string;
  /** Google Maps link for "Get directions". */
  mapUrl?: string;
};

/**
 * Office and facility locations. The site is not tied to one city: every
 * location listed here appears on the home and contact pages with its own map.
 * To add the UAE office later, append an entry with its address and map embed.
 */
export const LOCATIONS: Location[] = [
  {
    id: "india",
    label: "India",
    role: "Head office and manufacturing facility",
    addressLines: [
      "Road B Line 5, Plot No. 38/3, Odhav Road",
      "Odhav Industrial Estate, Ahmedabad",
      "Gujarat, 382415",
    ],
    mapEmbed:
      "https://maps.google.com/maps?q=Road+B+Line+5%2C+Plot+No.+38%2F3%2C+Odhav+Road%2C+Odhav+Industrial+Estate%2C+Ahmedabad%2C+Gujarat+382415&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Road+B+Line+5%2C+Plot+No.+38%2F3%2C+Odhav+Road%2C+Odhav+Industrial+Estate%2C+Ahmedabad%2C+Gujarat+382415",
  },
  // { id: "uae", label: "UAE", role: "Regional office", addressLines: ["…"], mapEmbed: "…", mapUrl: "…" },
];

/** Years in operation, computed from the single founding-year value. */
export function yearsInOperation(now: Date = new Date()): number {
  return Math.max(7, now.getFullYear() - SITE.foundedYear.value);
}

export const absoluteUrl = (path = "/") => new URL(path, SITE.url).toString();

export const mailto = (subject?: string, emailAddress: string = SITE.email) =>
  `mailto:${emailAddress}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const whatsappUrl = (
  text = "Hello Airsol, I would like to discuss an HVAC requirement.",
  whatsappNumber: string = SITE.phone.whatsapp,
) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

/**
 * Collects every unconfirmed value so the README / admin can list them.
 * Content files (projects, images) register their own items via `TODO_ITEMS`.
 */
export function unconfirmedSiteValues(): { key: string; note: string }[] {
  const out: { key: string; note: string }[] = [];
  for (const [key, v] of Object.entries(SITE) as [string, unknown][]) {
    if (typeof v === "object" && v !== null && "confirmed" in v && "note" in v) {
      const c = v as Confirmable<unknown>;
      if (!c.confirmed) out.push({ key, note: c.note });
    }
  }
  return out;
}
