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
  /** Emblem shape style */
  emblem:
    | "cross"
    | "hexagon"
    | "bolt"
    | "leaf"
    | "oil"
    | "star"
    | "crest"
    | "wheel"
    | "flame"
    | "crown"
    | "pizza"
    | "dome"
    | "building"
    | "globe"
    | "sport";
  /** Optional monogram inside emblem */
  mono?: string;
};

const BRANDS: Record<string, LogoBrand> = {
  "brussels-laboratories": {
    wordmark: "BRUSSELS",
    sub: "LABORATORIES",
    primary: "#0B4F6C",
    accent: "#00A896",
    emblem: "cross",
    mono: "BL",
  },
  "apollo-cvhf": {
    wordmark: "Apollo",
    sub: "CVHF HEART",
    primary: "#007C91",
    accent: "#F39C12",
    emblem: "cross",
    mono: "A",
  },
  "namostu-te-hospitals": {
    wordmark: "NAMO'STU TE",
    sub: "HOSPITALS",
    primary: "#1B4965",
    accent: "#2EC4B6",
    emblem: "cross",
    mono: "NT",
  },
  "highly-electrical-appliance": {
    wordmark: "HIGHLY",
    sub: "ELECTRICAL INDIA",
    primary: "#003B73",
    accent: "#00A8E8",
    emblem: "bolt",
    mono: "H",
  },
  "cropnosys-india": {
    wordmark: "CROPNOSYS",
    sub: "INDIA PVT. LTD",
    primary: "#1B5E20",
    accent: "#7CB342",
    emblem: "leaf",
    mono: "C",
  },
  "gujarat-fluorochemicals-gfl2": {
    wordmark: "GFL-2",
    sub: "GUJARAT FLUOROCHEMICALS",
    primary: "#0A2E5C",
    accent: "#0096C7",
    emblem: "hexagon",
    mono: "GFL",
  },
  "aia-engineering": {
    wordmark: "AIA",
    sub: "ENGINEERING",
    primary: "#1D3557",
    accent: "#E63946",
    emblem: "hexagon",
    mono: "AIA",
  },
  "indian-oil": {
    wordmark: "IndianOil",
    sub: "IOCL",
    primary: "#002B5C",
    accent: "#F37021",
    emblem: "oil",
    mono: "IO",
  },
  "army-dhrangadhra-jaisalmer": {
    wordmark: "INDIAN ARMY",
    sub: "DHRANGADHRA · JAISALMER",
    primary: "#3D4B28",
    accent: "#C59B27",
    emblem: "star",
    mono: "IA",
  },
  "ongc-mehsana": {
    wordmark: "ONGC",
    sub: "MEHSANA",
    primary: "#9B1B30",
    accent: "#D97706",
    emblem: "oil",
    mono: "ONGC",
  },
  "government-of-gujarat": {
    wordmark: "GOVT. OF GUJARAT",
    sub: "PUBLIC WORKS",
    primary: "#1E3A5F",
    accent: "#D97706",
    emblem: "crest",
    mono: "GJ",
  },
  "gandhinagar-municipal-corporation": {
    wordmark: "GMC",
    sub: "GANDHINAGAR",
    primary: "#0F4C5C",
    accent: "#2A9D8F",
    emblem: "crest",
    mono: "GMC",
  },
  "indian-railways": {
    wordmark: "INDIAN RAILWAYS",
    sub: "MINISTRY OF RAILWAYS",
    primary: "#8B1E24",
    accent: "#1D3557",
    emblem: "wheel",
    mono: "IR",
  },
  irctc: {
    wordmark: "IRCTC",
    sub: "INDIAN RAILWAYS",
    primary: "#003D82",
    accent: "#E85D04",
    emblem: "wheel",
    mono: "IR",
  },
  "sai-gandhinagar": {
    wordmark: "SAI",
    sub: "SPORTS AUTHORITY OF INDIA",
    primary: "#0B3C74",
    accent: "#F77F00",
    emblem: "sport",
    mono: "SAI",
  },
  "club-mahindra": {
    wordmark: "Club Mahindra",
    sub: "RESORTS",
    primary: "#C8102E",
    accent: "#F4A261",
    emblem: "crown",
    mono: "CM",
  },
  one8: {
    wordmark: "one8",
    sub: "BY VIRAT KOHLI",
    primary: "#111827",
    accent: "#D97706",
    emblem: "crown",
    mono: "18",
  },
  "the-secret-kitchen": {
    wordmark: "THE SECRET KITCHEN",
    sub: "CHEF AANAL KOTAK",
    primary: "#3D1E26",
    accent: "#C89B3C",
    emblem: "crown",
    mono: "SK",
  },
  "bhagwati-sweets-mart-patan": {
    wordmark: "BHAGWATI",
    sub: "SWEETS MART · PATAN",
    primary: "#9A2A1E",
    accent: "#E9A825",
    emblem: "crown",
    mono: "BS",
  },
  "kensville-golf-country-club": {
    wordmark: "KENSVILLE",
    sub: "GOLF & COUNTRY CLUB",
    primary: "#1B4332",
    accent: "#B59410",
    emblem: "leaf",
    mono: "K",
  },
  "ninis-kitchen": {
    wordmark: "NINI'S",
    sub: "KITCHEN",
    primary: "#7F1D1D",
    accent: "#D97706",
    emblem: "flame",
    mono: "NK",
  },
  "niro-by-ninis": {
    wordmark: "NIRO",
    sub: "BY NINI'S",
    primary: "#1F2937",
    accent: "#0D9488",
    emblem: "flame",
    mono: "NR",
  },
  "barbeque-culture": {
    wordmark: "BARBEQUE",
    sub: "CULTURE",
    primary: "#B91C1C",
    accent: "#F59E0B",
    emblem: "flame",
    mono: "BBQ",
  },
  "rustic-rays": {
    wordmark: "RUSTIC RAYS",
    sub: "DINING",
    primary: "#5C4033",
    accent: "#D97706",
    emblem: "flame",
    mono: "RR",
  },
  "kiwa-by-rustic-rays": {
    wordmark: "KIWA",
    sub: "BY RUSTIC RAYS",
    primary: "#2D3A3A",
    accent: "#D4A373",
    emblem: "leaf",
    mono: "KW",
  },
  realbite: {
    wordmark: "REALBITE",
    sub: "HOSPITALITY",
    primary: "#C2410C",
    accent: "#F59E0B",
    emblem: "flame",
    mono: "RB",
  },
  poptos: {
    wordmark: "POPTOS",
    sub: "CAFÉ & DINING",
    primary: "#D62828",
    accent: "#F77F00",
    emblem: "flame",
    mono: "P",
  },
  "papa-louies-pizza": {
    wordmark: "PAPA LOUIE'S",
    sub: "PIZZA",
    primary: "#B91C1C",
    accent: "#15803D",
    emblem: "pizza",
    mono: "PL",
  },
  "us-pizza": {
    wordmark: "US PIZZA",
    sub: "PIZZERIA",
    primary: "#1D4ED8",
    accent: "#DC2626",
    emblem: "pizza",
    mono: "US",
  },
  torritos: {
    wordmark: "TORRITOS",
    sub: "KITCHEN & GRILL",
    primary: "#9A3412",
    accent: "#EAB308",
    emblem: "flame",
    mono: "TR",
  },
  "hotel-dakshinayan": {
    wordmark: "DAKSHINAYAN",
    sub: "HOTEL & DINING",
    primary: "#78350F",
    accent: "#D97706",
    emblem: "dome",
    mono: "HD",
  },
  "hotel-saffron": {
    wordmark: "SAFFRON",
    sub: "HOTEL & BANQUETS",
    primary: "#B45309",
    accent: "#EA580C",
    emblem: "dome",
    mono: "HS",
  },
  "the-biryani-legend": {
    wordmark: "BIRYANI",
    sub: "THE LEGEND",
    primary: "#7C2D12",
    accent: "#D97706",
    emblem: "dome",
    mono: "BL",
  },
  "adani-shantigram": {
    wordmark: "adani",
    sub: "SHANTIGRAM",
    primary: "#004B87",
    accent: "#8E24AA",
    emblem: "building",
    mono: "A",
  },
  "jumbo-group-africa": {
    wordmark: "JUMBO GROUP",
    sub: "AFRICA",
    primary: "#0F2C59",
    accent: "#E63946",
    emblem: "globe",
    mono: "JG",
  },
  "modern-group-uganda": {
    wordmark: "MODERN GROUP",
    sub: "UGANDA · AFRICA",
    primary: "#134E4A",
    accent: "#F59E0B",
    emblem: "globe",
    mono: "MG",
  },
  "balaji-buildcon": {
    wordmark: "BALAJI",
    sub: "BUILDCON",
    primary: "#1E3A8A",
    accent: "#F97316",
    emblem: "building",
    mono: "BB",
  },
};

function EmblemSvg({ brand }: { brand: LogoBrand }) {
  const { emblem, primary, accent } = brand;
  return (
    <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden>
      <rect x="1.5" y="1.5" width="33" height="33" rx="8" fill={primary} fillOpacity="0.08" stroke={primary} strokeOpacity="0.24" strokeWidth="1.2" />
      {emblem === "cross" && (
        <>
          <rect x="15" y="7.5" width="6" height="21" rx="1.5" fill={primary} />
          <rect x="7.5" y="15" width="21" height="6" rx="1.5" fill={accent} />
        </>
      )}
      {emblem === "hexagon" && (
        <>
          <polygon points="18,6 28,12 28,24 18,30 8,24 8,12" fill="none" stroke={primary} strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="18,12 23,15 23,21 18,24 13,21 13,15" fill={accent} />
        </>
      )}
      {emblem === "bolt" && (
        <path d="M20 6L10 20h7l-1 10 10-14h-7l1-10z" fill={accent} stroke={primary} strokeWidth="1.5" strokeLinejoin="round" />
      )}
      {emblem === "leaf" && (
        <>
          <path d="M9 26C9 15 16 9 27 9c0 11-6 17-18 17z" fill={primary} fillOpacity="0.9" />
          <path d="M9 26c5-5 10-9 16-14" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {emblem === "oil" && (
        <>
          <circle cx="18" cy="18" r="10.5" fill="none" stroke={primary} strokeWidth="2.5" />
          <path d="M18 10.5c3 4 4.5 6.4 4.5 8.8a4.5 4.5 0 1 1-9 0c0-2.4 1.5-4.8 4.5-8.8z" fill={accent} />
        </>
      )}
      {emblem === "star" && (
        <>
          <circle cx="18" cy="18" r="10.5" fill="none" stroke={primary} strokeWidth="2" />
          <polygon points="18,8.5 20.6,14.3 27,15 22.2,19.4 23.5,25.6 18,22.4 12.5,25.6 13.8,19.4 9,15 15.4,14.3" fill={accent} />
        </>
      )}
      {emblem === "crest" && (
        <>
          <path d="M9 9h18v9c0 5.5-3.8 9.2-9 11-5.2-1.8-9-5.5-9-11V9z" fill={primary} />
          <path d="M13 15h10M15 20h6" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {emblem === "wheel" && (
        <>
          <circle cx="18" cy="18" r="10.5" fill="none" stroke={primary} strokeWidth="2.3" />
          <circle cx="18" cy="18" r="3" fill={accent} />
          <path d="M18 7.5v21M7.5 18h21M10.6 10.6l14.8 14.8M25.4 10.6L10.6 25.4" stroke={primary} strokeWidth="1.4" />
        </>
      )}
      {emblem === "sport" && (
        <>
          <circle cx="18" cy="18" r="10" fill="none" stroke={primary} strokeWidth="2.2" />
          <path d="M10 21c3-6 7-9 16-10-4 4-6 8-7 13-3-1-6-2-9-3z" fill={accent} />
        </>
      )}
      {emblem === "crown" && (
        <>
          <path d="M7.5 24L9.5 12l5.5 5 3-6 3 6 5.5-5 2 12h-21z" fill={primary} strokeLinejoin="round" />
          <rect x="8" y="25.5" width="20" height="2.8" rx="1.4" fill={accent} />
        </>
      )}
      {emblem === "flame" && (
        <>
          <path d="M18.5 7.5c1 3.6 5.5 5.4 5.5 10.5a6 6 0 1 1-12 0c0-2.6 1.2-4.8 3.2-6.5.2 2 1.2 3 2.2 3 .8 0 1.3-1.4 1.1-7z" fill={accent} />
          <path d="M10 26.5h16" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {emblem === "pizza" && (
        <>
          <path d="M18 7L28 27H8L18 7z" fill={accent} stroke={primary} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="18" cy="17" r="1.7" fill="#FFFFFF" />
          <circle cx="15" cy="22.5" r="1.5" fill="#FFFFFF" />
          <circle cx="21" cy="22.5" r="1.5" fill="#FFFFFF" />
        </>
      )}
      {emblem === "dome" && (
        <>
          <path d="M8 25h20v2.5H8z" fill={primary} />
          <path d="M10 25v-6a8 8 0 0 1 16 0v6" fill={accent} fillOpacity="0.9" />
          <path d="M18 8v3" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {emblem === "building" && (
        <>
          <rect x="8" y="11" width="9" height="17" rx="1" fill={primary} />
          <rect x="19" y="8" width="9" height="20" rx="1" fill={accent} />
          <path d="M11 15h3M11 19h3M22 12h3M22 16h3M22 20h3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {emblem === "globe" && (
        <>
          <circle cx="18" cy="18" r="10.5" fill="none" stroke={primary} strokeWidth="2" />
          <ellipse cx="18" cy="18" rx="4.5" ry="10.5" fill="none" stroke={accent} strokeWidth="1.8" />
          <path d="M7.5 18h21" stroke={primary} strokeWidth="1.6" />
        </>
      )}
    </svg>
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
  const brand = BRANDS[slug] ?? {
    wordmark: client.split(" ").slice(0, 2).join(" ").toUpperCase(),
    primary: "#0B2545",
    accent: "#00B4D8",
    emblem: "building" as const,
  };

  if (size === "sm") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <span
          style={{ backgroundColor: "#ffffff" }}
          className="grid size-8 shrink-0 place-items-center rounded-lg p-0.5 shadow-sm ring-1 ring-slate-200/80"
        >
          <EmblemSvg brand={brand} />
        </span>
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
      <EmblemSvg brand={brand} />
      <div className="min-w-0 leading-none">
        <p
          className={cn(
            "truncate font-sans font-extrabold tracking-normal",
            size === "lg" ? "text-xl" : "text-[14.5px]",
          )}
          style={{ color: brand.primary }}
        >
          {brand.wordmark}
        </p>
        {brand.sub ? (
          <p
            className="mt-1 truncate font-mono text-[9.5px] font-semibold tracking-wider uppercase"
            style={{ color: brand.accent }}
          >
            {brand.sub}
          </p>
        ) : null}
      </div>
    </div>
  );
}
