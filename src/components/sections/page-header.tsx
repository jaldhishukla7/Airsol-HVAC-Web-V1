import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { HvacIcon, type IconName } from "@/components/icons/hvac-icons";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Navy page header used on every inner page: breadcrumbs, H1, summary, and HVAC system schematic. */
export function PageHeader({
  crumbs,
  title,
  summary,
  icon,
  children,
  className,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  summary?: string;
  icon?: IconName;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("on-dark blueprint-dark relative overflow-hidden text-white", className)}>
      <div className="container-x relative grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} dark />
          <div className="mt-6 flex items-start gap-5">
            {icon ? (
              <span className="turbine-spin mt-1 hidden size-14 shrink-0 place-items-center rounded-xl border border-cyan/40 bg-navy-900/60 text-cyan shadow-[0_0_20px_rgba(0,180,216,0.25)] sm:grid">
                <HvacIcon name={icon} className="size-8" />
              </span>
            ) : null}
            <div className="animate-page-in min-w-0">
              <h1 className="max-w-[20ch] font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                {title}
              </h1>
              {summary ? <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-slate-300">{summary}</p> : null}
              {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
            </div>
          </div>
        </div>

        <HvacSystemSchematic />
      </div>
      <DuctDivider />
    </section>
  );
}

/**
 * Open, borderless HVAC Ceiling Ductwork, Damper & Diffuser Airflow blueprint
 * blended directly onto the dark header background (no boxes, no radial flower shapes).
 */
function HvacSystemSchematic() {
  return (
    <div aria-hidden className="pointer-events-none relative hidden h-52 select-none lg:flex lg:flex-col lg:justify-center">
      {/* Main Overhead Supply Duct Run */}
      <div className="relative flex w-full flex-col">
        {/* Top flanged duct wall */}
        <div className="relative h-px w-full bg-gradient-to-r from-cyan/20 via-cyan/60 to-cyan/20">
          {[15, 35, 55, 75, 92].map((pct) => (
            <span
              key={pct}
              className="absolute -top-1.5 h-3 w-px bg-cyan/70"
              style={{ left: `${pct}%` }}
            />
          ))}
        </div>

        {/* Duct interior: 3 parallel laminar airflow streamlines */}
        <div className="flex flex-col gap-2.5 bg-cyan/[0.04] py-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[2px] w-full overflow-hidden">
              <div
                className="airflow-strip-cold h-full w-[calc(100%+64px)]"
                style={{ animationDelay: `${i * -0.25}s` }}
              />
            </div>
          ))}
        </div>

        {/* Bottom flanged duct wall with two diffuser drop openings */}
        <div className="relative h-px w-full bg-gradient-to-r from-cyan/20 via-cyan/60 to-cyan/20">
          {[15, 35, 55, 75, 92].map((pct) => (
            <span
              key={pct}
              className="absolute -top-1.5 h-3 w-px bg-cyan/70"
              style={{ left: `${pct}%` }}
            />
          ))}
        </div>
      </div>

      {/* Two Architectural Ceiling Diffuser Drops & Downward Supply Curtains */}
      <div className="grid grid-cols-2 gap-12 px-10">
        {[0, 1].map((branch) => (
          <div key={branch} className="flex flex-col items-center">
            {/* Vertical duct collar */}
            <div className="flex h-5 w-16 justify-between border-x border-cyan/50 bg-cyan/[0.04] px-2 py-1">
              {[0, 1, 2].map((s) => (
                <div key={s} className="h-full w-[2px] overflow-hidden">
                  <div
                    className="airflow-vertical-down h-[calc(100%+28px)] w-full"
                    style={{ animationDelay: `${(branch * 3 + s) * -0.2}s` }}
                  />
                </div>
              ))}
            </div>

            {/* Angled Supply Diffuser Louver Cone */}
            <svg viewBox="0 0 120 18" className="h-[18px] w-32">
              <path d="M22 0 L8 16 H112 L98 0" fill="none" stroke="#00E5FF" strokeOpacity="0.6" strokeWidth="1.25" />
              <line x1="36" y1="2" x2="28" y2="14" stroke="#38D3F5" strokeOpacity="0.65" strokeWidth="1.2" />
              <line x1="60" y1="2" x2="60" y2="14" stroke="#38D3F5" strokeOpacity="0.65" strokeWidth="1.2" />
              <line x1="84" y1="2" x2="92" y2="14" stroke="#38D3F5" strokeOpacity="0.65" strokeWidth="1.2" />
            </svg>

            {/* Conditioned downward laminar air streams */}
            <div className="mt-1 flex h-16 w-28 justify-between overflow-hidden">
              {[0, 1, 2, 3, 4].map((line) => (
                <div key={line} className="h-full w-[2px] overflow-hidden opacity-75">
                  <div
                    className="airflow-vertical-down h-[calc(100%+28px)] w-full"
                    style={{ animationDelay: `${(branch * 2 + line) * -0.18}s` }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Section divider drawn like a precision HVAC duct seam with flange joints. */
export function DuctDivider({ tone = "light" }: { tone?: "light" | "ice" }) {
  return (
    <div className="relative block h-[18px] w-full overflow-hidden">
      <svg aria-hidden viewBox="0 0 1200 18" preserveAspectRatio="none" className="relative block h-[18px] w-full">
        <path
          d="M0 18V8h1200v10z"
          className={cn(tone === "ice" ? "fill-ice dark:fill-[#07172b]" : "fill-white dark:fill-[#061325]")}
        />
        <path d="M0 8h1200" stroke="#00B4D8" strokeOpacity=".5" strokeWidth="1.5" />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${i * 100} 3v5`} stroke="#00E5FF" strokeOpacity=".7" strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
}
