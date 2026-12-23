import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@content/articles";
import { INDUSTRIES } from "@content/industries";
import { INSTALLED_MACHINERY, MANUFACTURING_CAPABILITIES, MANUFACTURING_SPACE } from "@content/manufacturing";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS, SITE_PHOTOS } from "@content/projects";
import { SERVICES } from "@content/services";
import type { Faq } from "@content/types";
import { HvacIcon } from "@/components/icons/hvac-icons";
import { JsonLd } from "@/components/layout/json-ld";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { FaqSection } from "@/components/sections/faq-section";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { LocationsSection } from "@/components/sections/locations-section";
import { ProjectCard } from "@/components/sections/project-card";
import { ItemCard } from "@/components/sections/item-card";
import { Reveal, Stagger, StaggerItem } from "@/components/sections/motion";
import { DuctDivider } from "@/components/sections/page-header";
import { QuoteCta } from "@/components/sections/quote-cta";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import {
  articleSchema,
  hvacBusinessSchema,
  itemListSchema,
  organizationSchema,
  productSummarySchema,
  serviceSummarySchema,
  webApplicationSchema,
  webPageSchema,
  websiteSchema,
} from "@/lib/schema";

const HOME_FAQS: Faq[] = [
  {
    q: "Who manufactures HVAC equipment in Ahmedabad?",
    a: `Airsol HVAC Industry is an HVAC equipment and OEM manufacturer with its own ${MANUFACTURING_SPACE} facility at Road B Line 5, Plot No. 38/3, Odhav Road, Odhav Industrial Estate, Ahmedabad, Gujarat 382415. We manufacture HVAC ducting, AHUs, commercial kitchen exhaust hoods, ventilation equipment and sheet-metal components.`,
  },
  {
    q: "What does Airsol manufacture?",
    a: "We manufacture HVAC ducting, Air Handling Units (AHUs), commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial ventilation equipment, blowers and fans, air washers and TFA units, dust collectors, HEPA filtration housings, sheet-metal components, HVAC accessories and biogas dehumidifiers and dryers.",
  },
  {
    q: "What machinery does Airsol have?",
    a: "Our Ahmedabad facility is equipped with a 1.5 kW CNC laser cutting machine, sheet-metal shearing, power press/bending, drilling and grinding machines, 5 ft duct grooving, lock-forming, Pittsburgh lock-forming and TDF flange machines, and MIG, TIG, laser and foot-operated spot welding equipment.",
  },
  {
    q: "Which HVAC services does Airsol provide?",
    a: "Alongside equipment manufacturing, we provide HVAC system design, commercial kitchen exhaust, pharmaceutical and cleanroom HVAC, industrial and basement ventilation, duct fabrication and installation, AHU installation and commissioning, fire safety installation and AMC, and planned maintenance.",
  },
  {
    q: "What certifications and industry memberships does Airsol hold?",
    a: "Airsol HVAC Industry holds ISO 9001:2015 Quality Management System certification (Certificate No. VW26120097), MSME Sustainable (ZED) Bronze certification (Certificate No. 07092025_582819, Udyam: UDYAM-GJ-01-0136632), and is a Member of ISHRAE (the Indian Society of Heating, Refrigerating and Air Conditioning Engineers).",
  },
];

export const metadata = pageMetadata({
  title: "HVAC Equipment Manufacturer in Ahmedabad | Airsol",
  description:
    "We manufacture HVAC ducting, AHUs, kitchen exhaust hoods, ventilation equipment and sheet-metal components at our own facility in Ahmedabad.",
  path: "/",
  image: null,
});

const APPROACH = [
  {
    title: "Evaluate the application",
    body: "We start from what the space or process needs: its use, environmental conditions and the engineering standards that apply.",
  },
  {
    title: "Engineer the airflow",
    body: "Airflow, static pressure and filtration are calculated, and equipment is selected to run near its efficient point.",
  },
  {
    title: "Manufacture in-house",
    body: "AHUs, ducting, hoods and accessories are built in our own manufacturing facility to the approved drawings.",
  },
  {
    title: "Install and commission",
    body: "Our own site teams install, balance and measure the system, then hand over the readings.",
  },
  {
    title: "Support after handover",
    body: "Planned maintenance and after-sales support keep the system performing as designed.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* HVAC Industrial Performance & Telemetry Strip */}
      <section className="border-y border-line bg-ice/60 py-8 backdrop-blur-sm dark:border-line-dark dark:bg-navy-950/70">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <div className="relative border-l-2 border-cyan pl-4">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-cyan">
                AIRFLOW CAPACITY
              </span>
              <p className="mt-1 font-display text-3xl font-extrabold text-navy sm:text-4xl dark:text-white">
                5M+ <span className="text-xl font-bold text-cyan">CFM</span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Delivered across custom AHUs &amp; blowers</p>
            </div>
            <div className="relative border-l-2 border-cyan pl-4">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-cyan">
                CLEANROOM STANDARD
              </span>
              <p className="mt-1 font-display text-3xl font-extrabold text-navy sm:text-4xl dark:text-white">
                99.995% <span className="text-xl font-bold text-cyan">H14</span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">ISO 14644 Class 5 - 8 cGMP compliant</p>
            </div>
            <div className="relative border-l-2 border-cyan pl-4">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-cyan">
                SKILL MANPOWER
              </span>
              <p className="mt-1 font-display text-3xl font-extrabold text-navy sm:text-4xl dark:text-white">
                60+ <span className="text-xl font-bold text-cyan">Specialists</span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Engineers, fabricators &amp; site technicians</p>
            </div>
            <div className="relative border-l-2 border-cyan pl-4">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-cyan">
                TRACK RECORD
              </span>
              <p className="mt-1 font-display text-3xl font-extrabold text-navy sm:text-4xl dark:text-white">
                7+ <span className="text-xl font-bold text-cyan">Years</span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Turnkey engineering &amp; contracting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Manufactured */}
      <section aria-labelledby="products-title" className="container-x py-20">
        <Reveal>
          <SectionHeading
            id="products-title"
            tag="WE MANUFACTURE"
            title="Equipment we manufacture"
            intro="We manufacture HVAC ducting, Air Handling Units, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial blowers, air washers, dust collectors, sheet-metal fabrication and HVAC accessories in our own facility."
            action={
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/manufacturing-capacity" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                  OEM &amp; Manufacturing Capacity &rarr;
                </Link>
                <Link href="/products" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                  All Products &rarr;
                </Link>
              </div>
            }
          />
        </Reveal>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <StaggerItem key={p.slug}>
              <ItemCard href={`/products/${p.slug}`} icon={p.icon} title={p.short} summary={p.summary} />
            </StaggerItem>
          ))}
          {PRODUCT_EXTRAS.map((p) => (
            <StaggerItem key={p.name}>
              <ItemCard href={p.href} icon={p.icon} title={p.name} summary={p.summary} />
            </StaggerItem>
          ))}
        </Stagger>

        {/* AirnoX Metal Urban Furniture Showcase (matching ProKitchen card layout) */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl dark:text-white">
              Metal Urban Furniture
            </h3>
            <span className="rounded-full bg-cyan/15 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-ink uppercase ring-1 ring-cyan/35 dark:bg-cyan/20 dark:text-cyan">
              NEW LINEUP
            </span>
          </div>

          <Link
            href="/products/airnox"
            className="group mt-5 grid overflow-hidden rounded-2xl border border-line bg-navy shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan lg:grid-cols-[1.05fr_1fr] dark:border-line-dark"
          >
            <div className="relative min-h-[260px] overflow-hidden bg-navy-900 sm:min-h-[320px]">
              <Image
                src="/images/products/airnox-urban-furniture.jpg"
                alt="Airsol AirnoX commercial metal urban furniture lineup including benches, planters and bollards"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="blueprint-dark relative flex flex-col justify-center p-7 text-white sm:p-10">
              <div className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan uppercase">
                <span className="grid size-8 place-items-center rounded-full bg-cyan/15 text-cyan ring-1 ring-cyan/35">
                  <HvacIcon name="urbanBench" className="size-4" />
                </span>
                <span>METAL URBAN FURNITURE</span>
              </div>
              <h4 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Airsol AirnoX
              </h4>
              <p className="mt-3 max-w-[50ch] text-[15.5px] leading-relaxed text-slate-300">
                One coordinated lineup covering outdoor &amp; park benches, architectural planter boxes, SS 304/316
                bollards, litter &amp; recycling bins, bus &amp; car parking shelters, pergolas, canteen tables, and
                street lighting. Custom fabricated on request.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan transition-colors group-hover:text-white">
                <span>Explore AirnoX Lineup</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* OEM & Manufacturing Capacity */}
      <section aria-labelledby="capacity-title" className="border-t border-line bg-white py-20 dark:border-line-dark dark:bg-[#061325]">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              id="capacity-title"
              tag="OEM & IN-HOUSE MACHINERY"
              title="OEM & Manufacturing Capacity"
              intro={`Our ${MANUFACTURING_SPACE} facility in Ahmedabad, Gujarat is equipped with sheet-metal cutting, duct forming and welding machinery for both Airsol-branded HVAC equipment and OEM manufacturing against approved drawings.`}
              action={
                <Link href="/manufacturing-capacity" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                  Explore OEM &amp; Manufacturing Capacity &rarr;
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-xl border border-line bg-ice p-6 dark:border-line-dark dark:bg-navy-900">
              <h3 className="font-display text-2xl font-bold text-navy dark:text-white">Our Manufacturing Capabilities</h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-graphite dark:text-slate-300">
                {MANUFACTURING_CAPABILITIES.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-cyan-ink dark:text-cyan" strokeWidth={2} aria-hidden />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {INSTALLED_MACHINERY.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-line bg-white p-5 dark:border-line-dark dark:bg-navy-900"
                >
                  <h3 className="font-display text-lg font-bold text-navy dark:text-white">{group.category}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-graphite dark:text-slate-300">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-ink dark:bg-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-3 rounded-xl border border-line bg-ice p-5 sm:grid-cols-3 dark:border-line-dark dark:bg-navy-900">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-steel dark:text-cyan">
                ISO 9001:2015 Certified
              </p>
              <p className="mt-1 text-sm font-medium text-navy dark:text-white">
                Certificate No. VW26120097 · Quality Management System
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-steel dark:text-cyan">
                MSME ZED Bronze Certified
              </p>
              <p className="mt-1 text-sm font-medium text-navy dark:text-white">
                Certificate No. 07092025_582819 · Govt. of India MSME Scheme
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-steel dark:text-cyan">
                Industry Membership
              </p>
              <p className="mt-1 text-sm font-medium text-navy dark:text-white">
                Member of ISHRAE (Indian Society of Heating, Refrigerating and Air Conditioning Engineers)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Turnkey Services */}
      <section aria-labelledby="services-title" className="blueprint bg-ice dark:bg-[#07172b]">
        <DuctDivider tone="ice" />
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="services-title"
              tag="INSTALLATION & SERVICES"
              title="From design to handover, one contractor"
              intro="Alongside manufacturing, our engineering and site teams design, install, commission and maintain HVAC systems from our base in Odhav, Ahmedabad."
              action={
                <Link href="/services" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                  HVAC services in Ahmedabad &rarr;
                </Link>
              }
            />
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-xl border border-line shadow-md lg:block dark:border-line-dark">
              <Image
                src="/images/work/site-1.webp"
                alt="Rooftop air handling units connected to insulated supply ductwork"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Stagger className="divide-y divide-line border-y border-line dark:divide-line-dark dark:border-line-dark">
            {SERVICES.map((s) => (
              <StaggerItem key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex items-start gap-4 py-5.5">
                  <span className="turbine-spin airsol-service-icon">
                    <HvacIcon name={s.icon} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="airsol-service-title">{s.short}</span>
                    <span className="airsol-service-desc">{s.summary}</span>
                  </span>
                  <ArrowRight aria-hidden strokeWidth={1.5} className="airsol-service-arrow" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-title" className="container-x py-20">
        <Reveal>
          <SectionHeading
            id="industries-title"
            tag="SECTOR EXPERTISE"
            title="Industries we work in"
            intro="Specialized environmental air conditioning, filtration cascades and ventilation tailored to your industry standards."
            action={
              <Link href="/industries" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                All Industries &rarr;
              </Link>
            }
          />
        </Reveal>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <StaggerItem key={i.slug}>
              <ItemCard href={`/industries/${i.slug}`} icon={i.icon} title={i.name} summary={i.summary} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Engineering Process */}
      <section aria-labelledby="approach-title" className="on-dark blueprint-dark text-white">
        <div className="container-x py-20">
          <Reveal>
            <div className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-cyan uppercase">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span>ENGINEERING METHODOLOGY</span>
            </div>
            <h2 id="approach-title" className="max-w-[28ch] font-display text-3xl font-extrabold text-white sm:text-5xl">
              Why Airsol: every project is engineered, not picked from a catalogue
            </h2>
            <p className="mt-4 max-w-[64ch] text-[16px] leading-relaxed text-slate-300">
              Each project is evaluated on its application requirements, airflow, static pressure, filtration needs,
              environmental conditions and the engineering standards that apply. Our focus is cost-effective
              engineering, quality manufacturing, timely delivery and dependable after-sales service.
            </p>
          </Reveal>
          <Stagger as="div" className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-5">
            {APPROACH.map((step, i) => (
              <StaggerItem as="div" key={step.title} className="bg-navy p-6 transition-colors hover:bg-navy-800">
                <p className="font-mono text-3xl font-bold text-cyan" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Projects and Clients */}
      <section aria-labelledby="projects-title" className="py-20">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              id="projects-title"
              tag="VALIDATED INSTALLATIONS"
              title="Trusted by hospitals, hotels and industry"
              intro="A selection of the clients we have worked with. Open a project to see the sector and the systems involved."
              action={
                <Link href="/projects" className="link-underline text-[15px] font-semibold text-steel dark:text-cyan">
                  All Projects &rarr;
                </Link>
              }
            />
          </Reveal>
        </div>
        <div className="container-x mt-8">
          <ClientMarquee />
        </div>
        <div className="container-x">
          <ul className="reveal-group mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.filter((p) => p.featured)
              .slice(0, 6)
              .map((p) => (
                <li key={p.slug} className="reveal">
                  <ProjectCard project={p} />
                </li>
              ))}
          </ul>
          <div className="mt-16 flex items-center justify-between border-t border-line pt-8 dark:border-line-dark">
            <h3 className="font-display text-3xl font-bold text-navy dark:text-white">From our manufacturing &amp; project sites</h3>
            <span className="font-mono text-xs font-semibold text-cyan-ink dark:text-cyan">FABRICATION &bull; ON-SITE INSTALLATION</span>
          </div>
          <Gallery images={SITE_PHOTOS} variant="bento" className="mt-6" />
        </div>
      </section>

      {/* Engineering Tools & Calculators */}
      <section aria-labelledby="tools-title" className="blueprint border-t border-line bg-ice dark:bg-[#07172b] dark:border-line-dark">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <SectionHeading
              id="tools-title"
              tag="ENGINEERING SUITE"
              title="Quick HVAC engineering calculators"
              intro="Get a preliminary airflow figure before you call: convert units, size ventilation from air changes, or estimate kitchen hood exhaust."
            />
            <Button asChild variant="secondary" className="mt-6">
              <Link href="/tools">Open the HVAC tools &rarr;</Link>
            </Button>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-3">
            {[
              { href: "/tools#converter", icon: "airflow" as const, t: "CFM & CMH Converter", sub: "Convert volume flow rates" },
              { href: "/tools#ach", icon: "gauge" as const, t: "Air Changes (ACH)", sub: "Size room ventilation rate" },
              { href: "/tools#kitchen", icon: "hood" as const, t: "Kitchen Exhaust", sub: "Hood capture velocity estimate" },
            ].map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="spotlight aero-shimmer group airsol-card !p-5.5">
                  <div>
                    <span className="turbine-spin airsol-tool-icon">
                      <HvacIcon name={x.icon} className="size-6" />
                    </span>
                    <span className="mt-4 block font-display text-lg font-bold text-navy transition-colors group-hover:text-steel dark:text-white dark:group-hover:text-cyan">
                      {x.t}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-300">{x.sub}</span>
                  </div>
                  <span className="mt-4 flex items-center gap-1 font-mono text-[11px] font-semibold text-steel dark:text-cyan">
                    Calculate &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="container-x border-t border-line/70 py-10 dark:border-line-dark/70">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-navy dark:text-white">Engineering notes &amp; sizing guides</h3>
            <Link href="/blogs" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Articles &rarr;
            </Link>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link href={`/blogs/${a.slug}`} className="group airsol-card !p-4.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-ink dark:text-cyan">
                    {a.topic}
                  </span>
                  <span className="mt-2 block font-display text-base font-bold leading-snug text-navy group-hover:text-steel dark:text-white dark:group-hover:text-cyan">
                    {a.title}
                  </span>
                  <span className="mt-3 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {a.readingMinutes} min read &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-x border-t border-line py-16 dark:border-line-dark">
        <FaqSection faqs={HOME_FAQS} title="Frequently asked engineering questions" />
      </div>

      <LocationsSection className="border-t border-line dark:border-line-dark" />

      <QuoteCta showForm />
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          hvacBusinessSchema(),
          webPageSchema({
            path: "/",
            name: "HVAC Equipment Manufacturer in Ahmedabad | Airsol",
            description:
              "We manufacture HVAC ducting, AHUs, kitchen exhaust hoods, ventilation equipment and sheet-metal components at our own facility in Ahmedabad.",
          }),
          itemListSchema({
            name: "Airsol HVAC Equipment & Engineering Services",
            items: [
              ...PRODUCTS.map((p) => ({ name: p.name, href: `/products/${p.slug}` })),
              ...SERVICES.map((s) => ({ name: s.short, href: `/services/${s.slug}` })),
            ],
          }),
          ...PRODUCTS.map((p) =>
            productSummarySchema({
              name: p.name,
              description: p.summary,
              href: `/products/${p.slug}`,
              image: p.image?.src,
            }),
          ),
          productSummarySchema({
            name: "AirnoX Metal Urban Furniture",
            description:
              "Outdoor benches, architectural planters, stainless steel bollards, litter bins, shelters, pergolas and canteen tables engineered by Airsol.",
            href: "/products/airnox",
            category: "Architectural Metal Furniture",
          }),
          ...SERVICES.map((s) =>
            serviceSummarySchema({
              name: s.name,
              serviceType: s.short,
              description: s.summary,
              href: `/services/${s.slug}`,
            }),
          ),
          webApplicationSchema(),
          ...ARTICLES.map((a) => articleSchema(a)),
        ]}
      />
    </>
  );
}
