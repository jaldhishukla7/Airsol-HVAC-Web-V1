import { GUJARAT_CITIES } from "@content/gujarat";
import { INDUSTRIES } from "@content/industries";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { SERVICES } from "@content/services";
import type { IconName } from "@/components/icons/hvac-icons";

export type NavLeaf = { label: string; href: string; icon?: IconName; description?: string; badge?: string };
export type NavItem = NavLeaf & { mega?: { heading: string; items: NavLeaf[]; footer?: NavLeaf } };

export const MAIN_NAV: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    mega: {
      heading: "Equipment we manufacture",
      items: [
        ...PRODUCTS.map((p) => ({ label: p.short, href: `/products/${p.slug}`, icon: p.icon, description: p.summary })),
        ...PRODUCT_EXTRAS.map((p) => ({ label: p.name, href: p.href, icon: p.icon, description: p.summary })),
      ],
      footer: { label: "All Products", href: "/products" },
    },
  },
  {
    label: "Services",
    href: "/services",
    mega: {
      heading: "Engineering and site services",
      items: [
        ...SERVICES.map((s) => ({ label: s.short, href: `/services/${s.slug}`, icon: s.icon, description: s.summary })),
        {
          label: "HVAC company in Gujarat",
          href: "/gujarat",
          icon: "factory",
          description: "Gujarat manufacturing hub plus dedicated Gandhinagar and Vapi-Ankleshwar coverage.",
        },
      ],
      footer: { label: "All services & Gujarat coverage", href: "/services" },
    },
  },
  {
    label: "Manufacturing",
    href: "/manufacturing-capacity",
    mega: {
      heading: "OEM & in-house manufacturing",
      items: [
        {
          label: "OEM & Manufacturing Capacity",
          href: "/manufacturing-capacity",
          icon: "factory",
          description: "CNC laser cutting, duct forming, TDF flange, MIG, TIG, laser and spot welding machinery.",
        },
        {
          label: "Products We Manufacture",
          href: "/products",
          icon: "ahu",
          description: "AHUs, HVAC ducting, blowers, air washers, dust collectors, kitchen hoods and accessories.",
        },
        {
          label: "Sheet-Metal Fabrication",
          href: "/products/sheet-metal-fabrication",
          icon: "sheetMetal",
          description: "Custom sheet-metal housings, plenums, frames and enclosures built to approved drawings.",
        },
        {
          label: "HVAC Accessories & Supports",
          href: "/products/hvac-accessories",
          icon: "accessories",
          description: "TDF flanges, take-off collars, access doors and structural duct supports.",
        },
      ],
      footer: { label: "See OEM & manufacturing capacity", href: "/manufacturing-capacity" },
    },
  },
  { label: "AirnoX", href: "/products/airnox", badge: "NEW" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Tools", href: "/tools" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV: { heading: string; links: NavLeaf[] }[] = [
  { heading: "Products", links: PRODUCTS.map((p) => ({ label: p.short, href: `/products/${p.slug}` })) },
  { heading: "Services", links: [{ label: "HVAC services in Ahmedabad", href: "/services" }, ...SERVICES.map((s) => ({ label: s.short, href: `/services/${s.slug}` }))] },
  { heading: "Industries", links: INDUSTRIES.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })) },
  {
    heading: "Company",
    links: [
      { label: "OEM & manufacturing capacity", href: "/manufacturing-capacity" },
      { label: "HVAC company in Gujarat", href: "/gujarat" },
      ...GUJARAT_CITIES.map((c) => ({ label: `${c.name} HVAC`, href: `/gujarat/${c.slug}` })),
      { label: "About Airsol", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "International", href: "/international" },
      { label: "Engineering tools", href: "/tools" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact", href: "/contact" },
      { label: "Request a quote", href: "/request-a-quote" },
    ],
  },
];

export const LEGAL_NAV: NavLeaf[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of use", href: "/terms" },
];
