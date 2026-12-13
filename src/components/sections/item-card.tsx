import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HvacIcon, type IconName } from "@/components/icons/hvac-icons";
import { cn } from "@/lib/utils";

/** Map icons to engineering specification category tags */
const SPEC_TAGS: Partial<Record<IconName, string>> = {
  ahu: "MODULAR DOUBLE-SKIN",
  duct: "PRECISION FABRICATION",
  cleanroom: "ISO 14644 / H14 HEPA",
  filter: "MULTI-STAGE FILTRATION",
  fan: "DYNAMICALLY BALANCED",
  airWasher: "EVAPORATIVE COOLING",
  dust: "AIR POLLUTION CONTROL",
  hood: "COMMERCIAL EXTRACTION",
  airflow: "AIR DISTRIBUTION",
  basement: "VENTILATION SYSTEM",
  factory: "HEAVY INDUSTRIAL",
  hotel: "LOW-NOISE ACOUSTIC",
  pharma: "CGMP VALIDATED",
  food: "HYGIENIC STANDARD",
  building: "COMMERCIAL HVAC",
  warehouse: "LOGISTICS CLIMATE",
  wrench: "SITE COMMISSIONING",
  gauge: "DIFFERENTIAL SENSING",
  thermometer: "THERMAL CONTROL",
  ruler: "CUSTOM CALIBRATED",
  globe: "INTERNATIONAL EXPORT",
  fireSafety: "FIRE SAFETY & AMC",
  landmark: "PSU & GOVERNMENT",
  urbanBench: "METAL URBAN FURNITURE",
  biogasDehumidifier: "REFRIGERATED BIOGAS",
  biogasHeatless: "MOLECULAR SIEVE (-40°C)",
  biogasHeated: "HOT REGEN (-60°C)",
  sheetMetal: "CNC LASER & FORMING",
  accessories: "SUPPORTS & HARDWARE",
};

/** Engineered card for HVAC products, services and industry applications. */
export function ItemCard({
  href,
  icon,
  title,
  summary,
  className,
  headingLevel = "h3",
}: {
  href: string;
  icon: IconName;
  title: string;
  summary: string;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const specTag = SPEC_TAGS[icon] || "ENGINEERED SPECIFICATION";

  return (
    <Link
      href={href}
      data-spotlight
      className={cn("spotlight aero-shimmer corner-notch group airsol-card", className)}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="card-icon turbine-spin airsol-card-icon">
            <HvacIcon name={icon} className="size-7" />
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-muted/80 uppercase group-hover:text-cyan-ink dark:text-mist/70 dark:group-hover:text-cyan">
            {specTag}
            <span className="airsol-card-arrow">
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-3.5" />
            </span>
          </span>
        </div>

        <H className="mt-5 font-display text-[1.4rem] leading-snug font-bold tracking-tight text-navy transition-colors group-hover:text-steel dark:text-white dark:group-hover:text-cyan">
          {title}
        </H>

        <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
          {summary}
        </p>
      </div>

      <span className="mt-6 block border-t border-line/60 pt-3 font-mono text-[11px] font-semibold text-steel group-hover:text-cyan-ink dark:border-line-dark/60 dark:text-cyan dark:group-hover:text-cyan-light">
        View Specifications &rarr;
      </span>
    </Link>
  );
}
