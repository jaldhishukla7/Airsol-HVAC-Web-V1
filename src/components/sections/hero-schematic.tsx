"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

/** Section columns of the AHU drawing, in SVG viewBox units (640 × 340). */
const STAGES = [
  {
    id: "fresh",
    label: "Fresh Air & Mixing Chamber",
    telemetry: "AIR MIX: 80% RET / 20% OA • AMBIENT: 34°C",
    x0: 20,
    x1: 80,
    text: "Outdoor air enters through aerodynamic weather louvres and mixes with return air in precise proportions controlled by modulating motorized dampers.",
  },
  {
    id: "pre",
    label: "Pre-Filter Stage (G4)",
    telemetry: "MERV 8 (G4) • DELTA P: 60 Pa • ARRESTANCE: 90%",
    x0: 80,
    x1: 128,
    text: "Heavy-duty pleated pre-filters capture coarse particulate matter (PM10), extending the lifespan of fine filters and cooling coils downstream.",
  },
  {
    id: "fine",
    label: "Fine Bag Filter (F7/F9)",
    telemetry: "MERV 14 (F8) • DELTA P: 120 Pa • EU-7 STANDARD",
    x0: 128,
    x1: 190,
    text: "Deep-pocket synthetic media captures sub-micron dust, smoke, and pollen before air enters thermal conditioning coils and the blower.",
  },
  {
    id: "coil",
    label: "Cooling & Dehumidification Coil",
    telemetry: "CHILLED WATER 7°C / 12°C • 14°C OFF-COIL • STAINLESS PAN",
    x0: 190,
    x1: 262,
    text: "Multi-row copper tubes with mechanically bonded aluminum fins cool and dehumidify incoming air. Condensate drains seamlessly through a sloping stainless pan.",
  },
  {
    id: "fan",
    label: "Centrifugal Impeller Blower",
    telemetry: "DUTY: 18,500 CFM • TOTAL STATIC: 450 Pa • VFD CONTROLLED",
    x0: 262,
    x1: 440,
    text: "High-efficiency backward-curved or plug fan dynamically balanced to ISO 1940 Grade G2.5, delivering uniform static pressure across the distribution duct.",
  },
  {
    id: "hepa",
    label: "HEPA Terminal Stage (H14)",
    telemetry: "EFFICIENCY: 99.995% @ 0.3μm • ISO 14644 CLASS 5 COMPLIANT",
    x0: 440,
    x1: 500,
    text: "Gel-sealed or gasketed H14 HEPA filters provide certified particulate barrier for pharmaceutical, hospital OT, and cleanroom environments.",
  },
  {
    id: "supply",
    label: "Conditioned Supply Air Outlet",
    telemetry: "VELOCITY: 5.2 m/s • NOISE: < 55 dBA • LAMINAR DISTRIBUTION",
    x0: 500,
    x1: 580,
    text: "Ultra-pure, thermally conditioned laminar airflow discharges into the ducted building distribution network with acoustic attenuation.",
  },
] as const;

const VB_W = 640;
const VB_H = 340;
const TOP = 96;
const BOTTOM = 286;

/**
 * Interactive layer over the AHU drawing: hotspots for each section, an
 * aerodynamic highlight that glides between them, live telemetry metrics,
 * and an engineered caption panel.
 */
export function HeroSchematic() {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [active, setActive] = useState(6);
  const [touring, setTouring] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  // Start the looping animations shortly after load, and pause off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ready = false;
    let visible = true;
    const sync = () => el.setAttribute("data-play", String(ready && visible));
    const start = () => {
      ready = true;
      sync();
    };
    let t: number | undefined;
    if (document.readyState === "complete") t = window.setTimeout(start, 400);
    else window.addEventListener("load", () => (t = window.setTimeout(start, 400)), { once: true });
    const io = new IntersectionObserver(([e]) => {
      visible = Boolean(e?.isIntersecting);
      sync();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  // Auto-tour through the stages until the visitor interacts.
  useEffect(() => {
    if (!touring || reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % STAGES.length), 3400);
    return () => window.clearInterval(id);
  }, [touring, reduce]);

  const pick = useCallback((i: number) => {
    setTouring(false);
    setActive(i);
  }, []);

  const stage = STAGES[active]!;
  const pct = (v: number, total: number) => `${(v / total) * 100}%`;

  return (
    <div ref={ref} data-play="false" className="hero-schematic relative mx-auto w-full max-w-[640px]">
      <div className="relative rounded-xl border border-cyan/20 bg-navy-950/40 p-2 shadow-[0_0_35px_rgba(0,180,216,0.12)] backdrop-blur-sm">
        <AhuSchematic />

        {/* Hotspots & animated indicator overlays render client-side to keep SSR HTML lean */}
        {mounted ? (
          <>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute rounded-md border-2 border-cyan bg-cyan/15 shadow-[0_0_28px_rgba(0,229,255,0.4)]"
              initial={false}
              animate={{ left: pct(stage.x0, VB_W), width: pct(stage.x1 - stage.x0, VB_W) }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 28 }}
              style={{ top: pct(TOP, VB_H), height: pct(BOTTOM - TOP, VB_H) }}
            />
            <div role="group" aria-label="Sections of an air handling unit" className="absolute inset-0">
              {STAGES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={i === active}
                  aria-label={s.label}
                  onMouseEnter={() => pick(i)}
                  onFocus={() => pick(i)}
                  onClick={() => pick(i)}
                  className="absolute cursor-pointer rounded-md outline-offset-0 transition-colors hover:bg-cyan/10 focus-visible:outline-cyan"
                  style={{
                    left: pct(s.x0, VB_W),
                    width: pct(s.x1 - s.x0, VB_W),
                    top: pct(TOP, VB_H),
                    height: pct(BOTTOM - TOP, VB_H),
                  }}
                >
                  {i === active ? null : (
                    <span aria-hidden className="absolute top-2 left-1/2 size-2 -translate-x-1/2 rounded-full bg-cyan/70">
                      <span className="absolute inset-0 animate-ping rounded-full bg-cyan/60 [animation-duration:2.2s]" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </>
        ) : null}
      </div>

      {/* Engineering Caption & Real-time Telemetry Panel */}
      <div className="relative mx-auto mt-3.5 min-h-[120px] max-w-[640px] rounded-xl border border-cyan/25 bg-navy-900/90 p-4.5 shadow-[0_8px_24px_rgba(4,12,23,0.5)] backdrop-blur-md">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <p className="flex items-center gap-2.5 font-display text-lg font-bold text-white sm:text-xl">
                <span className="rounded bg-cyan/20 px-1.5 py-0.5 font-mono text-xs font-semibold text-cyan tabular-nums">
                  STAGE {active + 1}/{STAGES.length}
                </span>
                {stage.label}
              </p>
              <span className="font-mono text-[11px] font-medium tracking-wide text-cyan-light">
                {stage.telemetry}
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{stage.text}</p>
          </motion.div>
        </AnimatePresence>

        {/* Stage progress timeline dots */}
        <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5" aria-hidden>
          <span className="font-mono text-[10px] tracking-wider text-mist/70 uppercase">
            Interactive AHU Cross-Section • Click stage to inspect
          </span>
          <div className="flex gap-1.5">
            {STAGES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => pick(i)}
                aria-label={`Jump to stage ${i + 1}: ${s.label}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-6 bg-cyan shadow-[0_0_8px_#00e5ff]" : "w-2 bg-white/25 hover:bg-white/40",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const FAN = { cx: 352, cy: 190, r: 62 };

function impellerBlades() {
  const blades: string[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const r1 = 22;
    const r2 = FAN.r - 4;
    const x1 = FAN.cx + r1 * Math.cos(a);
    const y1 = FAN.cy + r1 * Math.sin(a);
    const a2 = a + 0.52;
    const x2 = FAN.cx + r2 * Math.cos(a2);
    const y2 = FAN.cy + r2 * Math.sin(a2);
    const am = a + 0.18;
    const rm = (r1 + r2) / 2 + 5;
    const cx = FAN.cx + rm * Math.cos(am);
    const cy = FAN.cy + rm * Math.sin(am);
    blades.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  }
  return blades;
}

const zigzag = (x: number, y0: number, y1: number, w: number, n: number) => {
  const step = (y1 - y0) / n;
  let d = `M${x} ${y0}`;
  for (let i = 1; i <= n; i++) d += `L${i % 2 ? x + w : x} ${y0 + i * step}`;
  return d;
};

const VB = { w: 640, h: 340 };

function AirflowLayer({ ys }: { ys: number[] }) {
  const warmIntake = { from: 0, to: 190, lines: ys };
  const conditionedSupply = { from: 262, to: VB.w, lines: ys.slice(1, 4) };

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {warmIntake.lines.map((y, i) => (
        <div
          key={`warm-${y}`}
          className="absolute h-[2px] overflow-hidden"
          style={{
            left: `${(warmIntake.from / VB.w) * 100}%`,
            width: `${((warmIntake.to - warmIntake.from) / VB.w) * 100}%`,
            top: `calc(${(y / VB.h) * 100}% - 1px)`,
          }}
        >
          <div className="airflow-strip-warm h-full w-[calc(100%+64px)]" style={{ animationDelay: `${i * -0.28}s` }} />
        </div>
      ))}
      {conditionedSupply.lines.map((y, i) => (
        <div
          key={`cold-${y}`}
          className="absolute h-[2.5px] overflow-hidden"
          style={{
            left: `${(conditionedSupply.from / VB.w) * 100}%`,
            width: `${((conditionedSupply.to - conditionedSupply.from) / VB.w) * 100}%`,
            top: `calc(${(y / VB.h) * 100}% - 1px)`,
          }}
        >
          <div className="airflow-strip-cold h-full w-[calc(100%+64px)]" style={{ animationDelay: `${i * -0.22}s` }} />
        </div>
      ))}
    </div>
  );
}

function Impeller({ blades }: { blades: string[] }) {
  const d = (FAN.r - 2) * 2;
  const x0 = FAN.cx - d / 2;
  const y0 = FAN.cy - d / 2;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        left: `${(x0 / VB.w) * 100}%`,
        top: `${(y0 / VB.h) * 100}%`,
        width: `${(d / VB.w) * 100}%`,
        aspectRatio: "1",
      }}
    >
      <svg viewBox={`${x0} ${y0} ${d} ${d}`} className="animate-spin-med h-full w-full will-change-transform">
        <circle cx={FAN.cx} cy={FAN.cy} r={FAN.r - 4} stroke="#00E5FF" strokeWidth="1.75" fill="none" opacity="0.9" />
        <circle cx={FAN.cx} cy={FAN.cy} r={FAN.r - 8} stroke="#00B4D8" strokeWidth="0.75" strokeDasharray="3 3" fill="none" opacity="0.6" />
        {blades.map((p) => (
          <path key={p} d={p} stroke="#38D3F5" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ))}
        <circle cx={FAN.cx} cy={FAN.cy} r="22" stroke="#00E5FF" strokeWidth="2" fill="#071A33" />
        <circle cx={FAN.cx} cy={FAN.cy} r="14" stroke="#00B4D8" strokeWidth="1" strokeDasharray="4 2" fill="#0B2545" />
        <circle cx={FAN.cx} cy={FAN.cy} r="6" fill="#00E5FF" />
      </svg>
    </div>
  );
}

function AhuSchematic() {
  const blades = impellerBlades();
  const flowYs = [128, 156, 184, 212, 240];
  const labels = [
    { x: 52, text: "Fresh Air" },
    { x: 104, text: "Pre-Filter" },
    { x: 160, text: "Fine Filter" },
    { x: 226, text: "Cooling Coil" },
    { x: 352, text: "Centrifugal Fan" },
    { x: 470, text: "HEPA Stage" },
    { x: 560, text: "Supply Duct" },
  ];

  return (
    <figure className="relative mx-auto w-full max-w-[640px]" aria-labelledby="ahu-caption">
      <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-labelledby="ahu-title">
        <title id="ahu-title">
          Cut-away engineering schematic of an air handling unit showing intake louvre, pre-filter, fine bag filter,
          chilled water coil, centrifugal blower, and terminal HEPA filter.
        </title>
        <g fontFamily="var(--font-display), sans-serif" fontSize="13" fontWeight="600" fill="#CBD5E1" textAnchor="middle">
          {labels.map((l, i) => (
            <g key={l.text}>
              <rect
                x={l.x - 36}
                y={i % 2 ? 46 : 28}
                width="72"
                height="20"
                rx="3"
                fill="#0A1F3A"
                stroke="#00B4D8"
                strokeWidth="0.75"
                strokeOpacity="0.5"
              />
              <text x={l.x} y={i % 2 ? 60 : 42} fill="#E2E8F0">
                {l.text}
              </text>
              <path d={`M${l.x} ${i % 2 ? 66 : 48}V94`} stroke="#00B4D8" strokeOpacity=".6" strokeWidth="1" strokeDasharray="2 2" />
            </g>
          ))}
        </g>
        <rect x="20" y="96" width="560" height="190" rx="6" fill="#0A1F3A" stroke="#00B4D8" strokeWidth="1.75" />
        <rect x="23" y="99" width="554" height="184" rx="4" fill="none" stroke="#1B375B" strokeWidth="1" />
        <path d="M580 138h52M580 244h52" stroke="#00B4D8" strokeWidth="1.75" />
        <path d="M632 130v122" stroke="#00E5FF" strokeWidth="1.75" strokeDasharray="4 4" />
        <g stroke="#00B4D8" strokeWidth="1" opacity=".18">
          {flowYs.map((y) => (
            <path key={y} d={`M0 ${y}H640`} />
          ))}
        </g>
        <g stroke="#94A3B8" strokeWidth="2">
          {[116, 138, 160, 182, 204, 226, 248, 270].map((y) => (
            <path key={y} d={`M24 ${y}l52 14`} />
          ))}
          <path d="M80 96v190" stroke="#1B375B" strokeWidth="2" />
        </g>
        <path d={zigzag(96, 100, 282, 16, 16)} stroke="#F77F00" strokeWidth="1.75" fill="none" opacity="0.9" />
        <path d="M128 96v190" stroke="#1B375B" strokeWidth="2" />
        <g stroke="#CBD5E1" strokeWidth="1.5" fill="none">
          {[106, 148, 190, 232].map((y) => (
            <path key={y} d={`M138 ${y}h30l12 18-12 18h-30`} />
          ))}
        </g>
        <path d="M190 96v190" stroke="#1B375B" strokeWidth="2" />
        <g stroke="#00E5FF" strokeWidth="1.5" fill="none">
          <rect x="204" y="106" width="46" height="162" rx="2" fill="#071A33" opacity="0.8" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M204 ${114 + i * 20}h46`} strokeOpacity=".6" />
          ))}
          <path d="M198 272h58v10h-58z" fill="#0077A0" stroke="#00E5FF" strokeWidth="1" />
        </g>
        <path d="M262 96v190" stroke="#1B375B" strokeWidth="2" />
        <path d={`M${FAN.cx - 78} ${FAN.cy}a78 78 0 1 1 78 78h-6`} stroke="#00B4D8" strokeWidth="2" fill="none" />
        <circle cx={FAN.cx} cy={FAN.cy} r={FAN.r} stroke="#38D3F5" strokeOpacity=".45" fill="none" />
        <path d="M440 96v190" stroke="#1B375B" strokeWidth="2" />
        <rect x="452" y="102" width="38" height="178" rx="2" stroke="#00E5FF" strokeWidth="2" fill="#061325" />
        <path d={zigzag(456, 104, 276, 30, 18)} stroke="#E0F7FF" strokeOpacity=".85" strokeWidth="1.2" fill="none" />
        <path d="M500 96v190" stroke="#1B375B" strokeWidth="2" />
        <g stroke="#00B4D8" strokeOpacity=".5" strokeWidth="1">
          <path d="M20 306v16M580 306v16M20 314h560" />
          <path d="M20 314l8-4v8zM580 314l-8-4v8z" fill="#00B4D8" />
        </g>
        <text
          x="300"
          y="332"
          textAnchor="middle"
          fontSize="11"
          fontWeight="500"
          fill="#94A3B8"
          fontFamily="var(--font-mono), monospace"
        >
          [ AIRFLOW VELOCITY: 2.5 m/s • STATIC PRESSURE: 450 Pa • ISO 14644 HEPA CASING ]
        </text>
      </svg>
      <AirflowLayer ys={flowYs} />
      <Impeller blades={blades} />
      <figcaption id="ahu-caption" className="sr-only">
        Interactive cross-section of a custom Airsol air handling unit. Select any section to read what it does.
      </figcaption>
    </figure>
  );
}
