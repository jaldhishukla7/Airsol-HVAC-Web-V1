import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoBrand = {
  /** Primary display mark / wordmark */
  wordmark: string;
  /** Optional secondary line */
  sub?: string;
  /** Primary brand hex */
  primary: string;
  /** Accent brand hex */
  accent: string;
  /** Authentic client logo / emblem / icon image under /public */
  iconSrc: string;
  /** Use cover only when iconSrc is a venue/dish photo rather than a logo/emblem */
  iconFit?: "contain" | "cover";
};

const BRANDS: Record<string, LogoBrand> = {
  "brussels-laboratories": {
    wordmark: "BRUSSELS",
    sub: "LABORATORIES",
    primary: "#0B4F6C",
    accent: "#00A896",
    iconSrc: "/images/client-icons/brussels-laboratories.png",
  },
  "apollo-cvhf": {
    wordmark: "Apollo",
    sub: "CVHF HEART",
    primary: "#007C91",
    accent: "#F39C12",
    iconSrc: "/images/client-icons/apollo-cvhf.png",
  },
  "namostu-te-hospitals": {
    wordmark: "NAMO'STU TE",
    sub: "HOSPITALS",
    primary: "#1B4965",
    accent: "#2EC4B6",
    iconSrc: "/images/client-icons/namostu-te-hospitals.png",
  },
  "highly-electrical-appliance": {
    wordmark: "HIGHLY",
    sub: "ELECTRICAL INDIA",
    primary: "#003B73",
    accent: "#00A8E8",
    iconSrc: "/images/client-icons/highly-electrical-appliance.png",
  },
  "cropnosys-india": {
    wordmark: "CROPNOSYS",
    sub: "INDIA PVT. LTD",
    primary: "#1B5E20",
    accent: "#7CB342",
    iconSrc: "/images/client-icons/cropnosys-web.png",
  },
  "gujarat-fluorochemicals-gfl2": {
    wordmark: "GFL-2",
    sub: "GUJARAT FLUOROCHEMICALS",
    primary: "#0A2E5C",
    accent: "#0096C7",
    iconSrc: "/images/client-icons/gujarat-fluorochemicals-gfl2.png",
  },
  "aia-engineering": {
    wordmark: "AIA",
    sub: "ENGINEERING",
    primary: "#1D3557",
    accent: "#E63946",
    iconSrc: "/images/client-icons/aia-engineering.png",
  },
  "indian-oil": {
    wordmark: "IndianOil",
    sub: "IOCL",
    primary: "#002B5C",
    accent: "#F37021",
    iconSrc: "/images/projects/indian-oil-hd.png",
  },
  "army-dhrangadhra-jaisalmer": {
    wordmark: "INDIAN ARMY",
    sub: "DHRANGADHRA · JAISALMER",
    primary: "#3D4B28",
    accent: "#C59B27",
    iconSrc: "/images/projects/army-dhrangadhra-jaisalmer.png",
  },
  "ongc-mehsana": {
    wordmark: "ONGC",
    sub: "MEHSANA",
    primary: "#9B1B30",
    accent: "#D97706",
    iconSrc: "/images/client-icons/ongc-mehsana.png",
  },
  "government-of-gujarat": {
    wordmark: "GOVT. OF GUJARAT",
    sub: "PUBLIC WORKS",
    primary: "#1E3A5F",
    accent: "#D97706",
    iconSrc: "/images/projects/government-of-gujarat-hd.png",
  },
  "gandhinagar-municipal-corporation": {
    wordmark: "GMC",
    sub: "GANDHINAGAR",
    primary: "#0F4C5C",
    accent: "#2A9D8F",
    iconSrc: "/images/projects/gandhinagar-municipal-corporation-hd.png",
  },
  "indian-railways": {
    wordmark: "INDIAN RAILWAYS",
    sub: "MINISTRY OF RAILWAYS",
    primary: "#8B1E24",
    accent: "#1D3557",
    iconSrc: "/images/projects/indian-railways.jpg",
  },
  irctc: {
    wordmark: "IRCTC",
    sub: "INDIAN RAILWAYS",
    primary: "#003D82",
    accent: "#E85D04",
    iconSrc: "/images/projects/irctc-fallback-hd.png",
  },
  "sai-gandhinagar": {
    wordmark: "SAI",
    sub: "SPORTS AUTHORITY OF INDIA",
    primary: "#0B3C74",
    accent: "#F77F00",
    iconSrc: "/images/client-icons/sai-gandhinagar.png",
  },
  "club-mahindra": {
    wordmark: "Club Mahindra",
    sub: "RESORTS",
    primary: "#C8102E",
    accent: "#F4A261",
    iconSrc: "/images/client-icons/club-mahindra.png",
  },
  one8: {
    wordmark: "one8",
    sub: "BY VIRAT KOHLI",
    primary: "#111827",
    accent: "#D97706",
    iconSrc: "/images/client-icons/one8.png",
  },
  "the-secret-kitchen": {
    wordmark: "THE SECRET KITCHEN",
    sub: "CHEF AANAL KOTAK",
    primary: "#3D1E26",
    accent: "#C89B3C",
    iconSrc: "/images/client-icons/the-secret-kitchen.png",
  },
  "bhagwati-sweets-mart-patan": {
    wordmark: "BHAGWATI",
    sub: "SWEETS MART · PATAN",
    primary: "#9A2A1E",
    accent: "#E9A825",
    iconSrc: "/images/projects/bhagwati-sweets-mart-patan-real.jpg",
  },
  "kensville-golf-country-club": {
    wordmark: "KENSVILLE",
    sub: "GOLF & COUNTRY CLUB",
    primary: "#1B4332",
    accent: "#B59410",
    iconSrc: "/images/client-icons/kensville-golf-country-club.png",
  },
  "ninis-kitchen": {
    wordmark: "NINI'S",
    sub: "KITCHEN",
    primary: "#7F1D1D",
    accent: "#D97706",
    iconSrc: "/images/client-icons/ninis-kitchen.png",
  },
  "niro-by-ninis": {
    wordmark: "NIRO",
    sub: "BY NINI'S",
    primary: "#1F2937",
    accent: "#0D9488",
    iconSrc: "/images/projects/niro-by-ninis-hd.jpg",
    iconFit: "cover",
  },
  "barbeque-culture": {
    wordmark: "BARBEQUE",
    sub: "CULTURE",
    primary: "#B91C1C",
    accent: "#F59E0B",
    iconSrc: "/images/projects/barbeque-culture-real.jpg",
    iconFit: "cover",
  },
  "rustic-rays": {
    wordmark: "RUSTIC RAYS",
    sub: "DINING",
    primary: "#5C4033",
    accent: "#D97706",
    iconSrc: "/images/projects/rustic-rays-real.jpg",
    iconFit: "cover",
  },
  "kiwa-by-rustic-rays": {
    wordmark: "KIWA",
    sub: "BY RUSTIC RAYS",
    primary: "#2D3A3A",
    accent: "#D4A373",
    iconSrc: "/images/client-icons/kiwa-by-rustic-rays.png",
  },
  realbite: {
    wordmark: "REALBITE",
    sub: "HOSPITALITY",
    primary: "#C2410C",
    accent: "#F59E0B",
    iconSrc: "/images/projects/realbite-bing2.png",
  },
  poptos: {
    wordmark: "POPTOS",
    sub: "CAFÉ & DINING",
    primary: "#D62828",
    accent: "#F77F00",
    iconSrc: "/images/projects/poptos-bing.jpg",
    iconFit: "cover",
  },
  "papa-louies-pizza": {
    wordmark: "PAPA LOUIE'S",
    sub: "PIZZA",
    primary: "#B91C1C",
    accent: "#15803D",
    iconSrc: "/images/client-icons/papa-louies-pizza.png",
  },
  "us-pizza": {
    wordmark: "US PIZZA",
    sub: "PIZZERIA",
    primary: "#1D4ED8",
    accent: "#DC2626",
    iconSrc: "/images/client-icons/us-pizza.webp",
  },
  torritos: {
    wordmark: "TORRITOS",
    sub: "KITCHEN & GRILL",
    primary: "#9A3412",
    accent: "#EAB308",
    iconSrc: "/images/client-icons/torritos.png",
  },
  "hotel-dakshinayan": {
    wordmark: "DAKSHINAYAN",
    sub: "HOTEL & DINING",
    primary: "#78350F",
    accent: "#D97706",
    iconSrc: "/images/projects/hotel-dakshinayan-bing.png",
  },
  "hotel-saffron": {
    wordmark: "SAFFRON",
    sub: "HOTEL & BANQUETS",
    primary: "#B45309",
    accent: "#EA580C",
    iconSrc: "/images/projects/hotel-saffron-hd.png",
  },
  "the-biryani-legend": {
    wordmark: "BIRYANI",
    sub: "THE LEGEND",
    primary: "#7C2D12",
    accent: "#D97706",
    iconSrc: "/images/projects/the-biryani-legend-bing.jpg",
    iconFit: "cover",
  },
  "adani-shantigram": {
    wordmark: "adani",
    sub: "SHANTIGRAM",
    primary: "#004B87",
    accent: "#8E24AA",
    iconSrc: "/images/client-icons/adani-shantigram.png",
  },
  "jumbo-group-africa": {
    wordmark: "JUMBO GROUP",
    sub: "AFRICA",
    primary: "#0F2C59",
    accent: "#E63946",
    iconSrc: "/images/projects/jumbo-group-africa.jpg",
  },
  "modern-group-uganda": {
    wordmark: "MODERN GROUP",
    sub: "UGANDA · AFRICA",
    primary: "#134E4A",
    accent: "#F59E0B",
    iconSrc: "/images/client-icons/modern-group-uganda.jpg",
  },
  "balaji-buildcon": {
    wordmark: "BALAJI",
    sub: "BUILDCON",
    primary: "#1E3A8A",
    accent: "#F97316",
    iconSrc: "/images/projects/balaji-buildcon-bing.jpg",
  },
};

function ClientIcon({ brand, client, size }: { brand?: LogoBrand; client: string; size: "sm" | "md" | "lg" }) {
  const boxSize = size === "lg" ? "size-11" : size === "sm" ? "size-8" : "size-9";
  if (!brand?.iconSrc) {
    const initials = client
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    return (
      <span
        style={{ backgroundColor: "#0B2545" }}
        className={cn("grid shrink-0 place-items-center rounded-md font-mono text-xs font-bold text-white", boxSize)}
      >
        {initials}
      </span>
    );
  }
  const isCover = brand.iconFit === "cover";
  return (
    <span
      style={{ backgroundColor: "#ffffff" }}
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-md ring-1 ring-slate-200/80",
        isCover ? "p-0" : "p-0.5",
        boxSize,
      )}
    >
      <Image
        src={brand.iconSrc}
        alt=""
        width={64}
        height={64}
        unoptimized
        className={cn("h-full w-full", isCover ? "object-cover" : "object-contain")}
      />
    </span>
  );
}

export function ClientLogo({
  slug,
  client,
  size = "md",
  className,
}: {
  slug: string;
  client: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const brand = BRANDS[slug];
  const wordmark = brand?.wordmark ?? client.split(" ").slice(0, 2).join(" ").toUpperCase();
  const primary = brand?.primary ?? "#0B2545";
  const accent = brand?.accent ?? "#00B4D8";
  const sub = brand?.sub;

  if (size === "sm") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <ClientIcon brand={brand} client={client} size="sm" />
        <span className="font-sans text-base font-bold tracking-normal whitespace-nowrap text-navy dark:text-white">
          {client}
        </span>
      </span>
    );
  }

  return (
    <div
      style={{ backgroundColor: "#ffffff" }}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3.5 py-2.5 shadow-sm ring-1 ring-slate-200/80",
        size === "lg" && "px-5 py-3.5",
        className,
      )}
    >
      <ClientIcon brand={brand} client={client} size={size} />
      <div className="min-w-0 leading-none">
        <p
          className={cn(
            "truncate font-sans font-extrabold tracking-normal",
            size === "lg" ? "text-xl" : "text-[14.5px]",
          )}
          style={{ color: primary }}
        >
          {wordmark}
        </p>
        {sub ? (
          <p
            className="mt-1 truncate font-mono text-[9.5px] font-semibold tracking-wider uppercase"
            style={{ color: accent }}
          >
            {sub}
          </p>
        ) : null}
      </div>
    </div>
  );
}
