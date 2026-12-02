import { Check, Layers, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AIRNOX } from "@content/airnox";
import { HvacIcon } from "@/components/icons/hvac-icons";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FaqSection } from "@/components/sections/faq-section";
import { DuctDivider } from "@/components/sections/page-header";
import { QuoteSection } from "@/components/sections/quote-section";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Airsol AirnoX — Metal Urban Furniture & Street Products | Airsol",
  description:
    "Airsol AirnoX metal urban furniture lineup: park benches, architectural planters, stainless steel bollards, outdoor dustbins, bus shelters, car sheds, pergolas, and canteen tables.",
  path: "/products/airnox",
});

export default function AirnoxPage() {
  return (
    <>
      {/* Hero Banner matching ProKitchen style */}
      <section className="on-dark blueprint-dark relative overflow-hidden text-white">
        <Image
          src="/images/products/airnox-urban-furniture.jpg"
          alt="Airsol AirnoX commercial metal urban furniture in a landscaped plaza"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B2545]/88 to-[#0B2545]/75"
        />
        <div className="container-x relative z-10 py-14 sm:py-20">
          <div className="animate-page-in max-w-4xl">
            <Breadcrumbs
              dark
              items={[
                { label: "Products", href: "/products" },
                { label: AIRNOX.brand, href: "/products/airnox" },
              ]}
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/15 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan uppercase">
                <HvacIcon name="urbanBench" className="size-3.5" />
                NEW LINEUP
              </span>
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-white sm:text-6xl">
              {AIRNOX.brand}
            </h1>
            <p className="mt-3 font-display text-2xl font-semibold text-cyan sm:text-3xl">
              {AIRNOX.subtitle}
            </p>
            <p className="mt-4 max-w-[65ch] text-[16.5px] leading-relaxed text-mist">
              {AIRNOX.heroSummary}
            </p>

            {/* 3 Feature Pills */}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {AIRNOX.pills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-white/25 bg-navy-900/75 px-4 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm sm:text-sm"
                >
                  {pill}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#quote-title">Request AirnoX Quote</Link>
              </Button>
              {SITE.phones.map((p) => (
                <Button key={p.tel} asChild size="lg" variant="ghostDark">
                  <a href={`tel:${p.tel}`}>Call {p.display}</a>
                </Button>
              ))}
            </div>
          </div>
        </div>
        <DuctDivider />
      </section>

      {/* Editorial Overview */}
      <section className="container-x py-16">
        <div className="max-w-[78ch]">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl dark:text-white">
            {AIRNOX.overviewHeading}
          </h2>
          <div className="mt-5 space-y-4 text-[16.5px] leading-[1.75] text-graphite dark:text-slate-300">
            {AIRNOX.overviewParagraphs.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>

        {/* 4 Engineering Highlights */}
        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AIRNOX.highlights.map((h) => (
            <div
              key={h.number}
              className="rounded-xl border border-line bg-white p-6 transition-all hover:border-cyan dark:border-line-dark dark:bg-[#0a1c32]"
            >
              <span className="font-mono text-2xl font-bold text-cyan-ink dark:text-cyan">{h.number}</span>
              <dt className="mt-2 font-display text-xl font-bold text-navy dark:text-white">{h.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{h.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 10 Metal Urban Furniture Categories */}
      <section className="blueprint border-y border-line bg-ice py-16 dark:border-line-dark dark:bg-[#07172b]">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-ink uppercase dark:text-cyan">
              COMPLETE URBAN INFRASTRUCTURE LINEUP
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl dark:text-white">
              Metal urban furniture categories
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Custom-manufactured across Mild Steel, SS 304/316, Aluminium, and Metal–WPC/NFC hybrids for commercial,
              real estate, hospitality, and smart-city developments.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {AIRNOX.categories.map((cat) => (
              <article
                key={cat.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all hover:border-cyan dark:border-line-dark dark:bg-[#0a1c32]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={cat.image.src}
                    alt={cat.image.alt}
                    fill
                    sizes="(min-width: 768px) 580px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#061224]/80 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-5 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#061224]/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan uppercase backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-cyan" aria-hidden />
                    {cat.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-navy dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {cat.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[14.5px] leading-relaxed text-graphite dark:text-slate-200">
                    {cat.highlights.map((hl) => (
                      <li key={hl} className="flex gap-2.5">
                        <Check
                          className="mt-1 size-4 shrink-0 text-cyan-ink dark:text-cyan"
                          strokeWidth={2}
                          aria-hidden
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 grid gap-4 border-t border-line/70 pt-5 text-xs sm:grid-cols-2 dark:border-line-dark">
                    <div>
                      <dt className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Materials
                      </dt>
                      <dd className="mt-1 leading-relaxed font-medium text-navy dark:text-slate-200">
                        {cat.materials}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Applications
                      </dt>
                      <dd className="mt-1 leading-relaxed font-medium text-navy dark:text-slate-200">
                        {cat.applications}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Customization Section */}
      <section className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-ink uppercase dark:text-cyan">
              CLIMATE-TESTED ENGINEERING
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl dark:text-white">
              Materials &amp; performance comparison
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Engineered for intense UV exposure, heavy monsoons, and coastal salt spray across Indian cities.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-line dark:border-line-dark">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-ice font-mono text-xs uppercase text-navy dark:border-line-dark dark:bg-navy-900 dark:text-cyan">
                  <tr>
                    <th className="px-4 py-3">Material</th>
                    <th className="px-4 py-3">Lifespan</th>
                    <th className="px-4 py-3">Maintenance</th>
                    <th className="px-4 py-3">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white dark:divide-line-dark dark:bg-[#0a1c32]">
                  {AIRNOX.materials.map((m) => (
                    <tr key={m.material}>
                      <td className="px-4 py-3 font-semibold text-navy dark:text-white">{m.material}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.lifespan}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.maintenance}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-ink uppercase dark:text-cyan">
              CUSTOM FABRICATION
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy dark:text-white">
              Customization options
            </h2>
            <div className="mt-6 space-y-3">
              {AIRNOX.customizationOptions.map((opt, idx) => {
                const CUSTOMIZATION_ICONS = [Layers, Wrench, Sparkles, ShieldCheck] as const;
                const Icon = CUSTOMIZATION_ICONS[idx % CUSTOMIZATION_ICONS.length]!;
                return (
                  <div
                    key={opt.title}
                    className="flex gap-3.5 rounded-xl border border-line bg-white p-4 dark:border-line-dark dark:bg-[#0a1c32]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-ice text-steel dark:bg-navy-900 dark:text-cyan">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy dark:text-white">{opt.title}</h3>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{opt.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border border-line bg-ice p-5 dark:border-line-dark dark:bg-[#0a1c32]">
              <h3 className="font-display text-lg font-bold text-navy dark:text-white">Sectors we supply</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {AIRNOX.sectors.map((sec) => (
                  <li key={sec} className="flex items-center gap-2 text-sm text-graphite dark:text-slate-300">
                    <span className="size-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <FaqSection faqs={[...AIRNOX.faqs]} />
        </div>
      </section>

      <QuoteSection projectType="airnox" subject="AirnoX Metal Urban Furniture" />
    </>
  );
}
