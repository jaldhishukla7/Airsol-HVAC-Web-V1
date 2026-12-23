import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroSchematic } from "@/components/sections/hero-schematic";
import { Button } from "@/components/ui/button";

/**
 * Modern HVAC Industrial Hero Section.
 * Features live HVAC telemetry HUD indicators, cut-away AHU cross-section
 * schematic with multi-temperature thermodynamic airflow streams, rotating
 * aerodynamic centrifugal impeller, and precision engineering typography.
 */
export function Hero() {
  return (
    <section className="on-dark blueprint-dark relative overflow-hidden text-white">
      {/* Background radial aero-glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-cyan/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-0 h-[500px] w-[500px] rounded-full bg-steel/20 blur-[100px]"
      />

      <div className="container-x relative z-10 grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:pt-16 lg:pb-24">
        <div>
          {/* Live HVAC Telemetry HUD Indicator */}
          <div className="animate-page-in inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan/35 bg-navy-900/85 px-3.5 py-1.5 shadow-[0_0_20px_rgba(0,180,216,0.2)] backdrop-blur-md">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75 [animation-duration:2s]" />
              <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-light uppercase">
              HVAC TELEMETRY: OPTIMAL
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span className="hidden font-mono text-[11px] text-slate-300 sm:block">
              18,500 CFM • 450 Pa • HEPA 99.995%
            </span>
          </div>

          <h1
            className="animate-page-in mt-5 font-display text-[2.45rem] leading-[1.03] font-extrabold tracking-tight text-white sm:text-5xl xl:text-[3.75rem]"
            style={{ animationDelay: "80ms" }}
          >
            HVAC Equipment Manufacturer{" "}
            <span className="bg-gradient-to-r from-white via-cyan-light to-cyan bg-clip-text text-transparent">
              in Ahmedabad, Gujarat
            </span>
          </h1>

          <p
            className="animate-page-in mt-4 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
            style={{ animationDelay: "120ms" }}
          >
            Redefine <span className="text-blue-400">Air</span> for <span className="text-green-400">Greener</span> Tomorrow
          </p>

          <p
            className="animate-page-in mt-4 max-w-[56ch] text-[16px] leading-relaxed text-slate-300"
            style={{ animationDelay: "160ms" }}
          >
            Airsol HVAC Industry is an HVAC equipment manufacturer in Ahmedabad, Gujarat. We manufacture HVAC ducting,
            Air Handling Units, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial
            ventilation equipment, sheet-metal components and HVAC accessories in our own facility. We also install,
            commission and maintain HVAC systems.
          </p>

          {/* Action CTAs */}
          <div className="animate-page-in mt-8 flex flex-wrap items-center gap-3.5" style={{ animationDelay: "240ms" }}>
            <Button asChild size="lg" className="shadow-[0_0_24px_rgba(247,127,0,0.4)]">
              <Link href="/request-a-quote" className="flex items-center gap-2">
                <span>Request a Quote</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghostDark" className="border border-cyan/30 hover:border-cyan/70">
              <Link href="/manufacturing-capacity">OEM &amp; Manufacturing Capacity</Link>
            </Button>
            <Link
              href="/services"
              className="link-underline px-2 py-2 text-sm font-semibold text-cyan-light transition-colors hover:text-white"
            >
              Discuss an HVAC Project &rarr;
            </Link>
          </div>

          {/* Engineering credentials bar */}
          <div
            className="animate-page-in mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3"
            style={{ animationDelay: "320ms" }}
          >
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="size-4 shrink-0 text-cyan" />
              <span>AMCA &amp; ASHRAE Standards</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="size-4 shrink-0 text-cyan" />
              <span>ISO 14644 Cleanrooms</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 text-xs text-slate-300 sm:col-span-1">
              <CheckCircle2 className="size-4 shrink-0 text-cyan" />
              <span>In-House Fabrication</span>
            </div>
          </div>
        </div>

        {/* Interactive AHU Schematic */}
        <div className="animate-schematic-in">
          <HeroSchematic />
        </div>
      </div>
    </section>
  );
}
