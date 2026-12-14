import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { HvacIcon } from "@/components/icons/hvac-icons";
import { ItemCard } from "@/components/sections/item-card";
import { Stagger, StaggerItem } from "@/components/sections/motion";
import { PageHeader } from "@/components/sections/page-header";
import { QuoteCta } from "@/components/sections/quote-cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "HVAC & Biogas Equipment Products | Airsol",
  description:
    "We manufacture HVAC ducting, AHUs, kitchen exhaust hoods, blowers, air washers, dust collectors, HEPA filtration and SS304/SS316L refrigerated & molecular sieve biogas dehumidifiers and dryers in Ahmedabad.",
  path: "/products",
});

export default function ProductsPage() {
  const hvacProducts = PRODUCTS.filter((p) => !p.slug.startsWith("biogas-"));
  const biogasProducts = PRODUCTS.filter((p) => p.slug.startsWith("biogas-"));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Products", href: "/products" }]}
        title="HVAC equipment we manufacture"
        summary="We manufacture HVAC equipment, sheet-metal components and accessories in our Ahmedabad facility, configured for each project's airflow, static pressure and installation conditions."
      >
        <Link
          href="/manufacturing-capacity"
          className="rounded-md bg-orange px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-orange-600"
        >
          See Our Manufacturing Capacity &rarr;
        </Link>
        <Link
          href="/request-a-quote"
          className="rounded-md border border-white/30 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan"
        >
          Request a Quote
        </Link>
      </PageHeader>
      <section className="container-x py-16">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hvacProducts.map((p) => (
            <StaggerItem key={p.slug}>
              <ItemCard headingLevel="h2" href={`/products/${p.slug}`} icon={p.icon} title={p.name} summary={p.summary} />
            </StaggerItem>
          ))}
        </Stagger>

        {/* Biogas Dehumidifiers & Dryers */}
        <div id="biogas" className="mt-16 scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4 dark:border-line-dark">
            <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">
              Biogas Dehumidifiers &amp; Dryers
            </h2>
            <span className="font-mono text-xs font-medium tracking-wider text-muted uppercase dark:text-slate-400">
              {biogasProducts.length} Equipment Solutions
            </span>
          </div>

          <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
            {biogasProducts.map((p) => (
              <StaggerItem key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:shadow-[0_12px_30px_-8px_rgba(0,180,216,0.22)] dark:border-line-dark dark:bg-[#0a1c32]/95 dark:hover:border-cyan"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                    {p.image ? (
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 768px) 33vw, 100vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : null}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/15 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 grid size-9 place-items-center rounded-full bg-cyan text-navy shadow-md ring-2 ring-white/25 transition-transform duration-300 group-hover:scale-105">
                      <HvacIcon name={p.icon} className="size-4.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-steel dark:text-white dark:group-hover:text-cyan">
                      {p.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-graphite dark:text-slate-300">
                      {p.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-steel transition-colors group-hover:text-cyan-ink dark:text-cyan">
                      <span>View Details</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <h2 className="mt-16 font-display text-3xl font-semibold">Supplied as part of complete systems</h2>
        <p className="mt-2 max-w-[62ch] text-muted">
          These products are designed and installed with the rest of the system, so they are described on the
          related service pages.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRODUCT_EXTRAS.map((p) => (
            <li key={p.name}>
              <ItemCard href={p.href} icon={p.icon} title={p.name} summary={p.summary} />
            </li>
          ))}
        </ul>
      </section>
      <QuoteCta />
    </>
  );
}
