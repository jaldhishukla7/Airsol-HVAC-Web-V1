import Link from "next/link";
import { GUJARAT_CITIES, GUJARAT_HUB } from "@content/gujarat";
import { INDUSTRIES } from "@content/industries";
import { PRODUCTS } from "@content/products";
import { PROJECTS } from "@content/projects";
import { SERVICES } from "@content/services";
import { JsonLd } from "@/components/layout/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { ItemCard } from "@/components/sections/item-card";
import { Stagger, StaggerItem } from "@/components/sections/motion";
import { PageHeader } from "@/components/sections/page-header";
import { ProjectCard } from "@/components/sections/project-card";
import { QuoteCta } from "@/components/sections/quote-cta";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, hvacBusinessSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: GUJARAT_HUB.seoTitle,
  description: GUJARAT_HUB.metaDescription,
  path: "/gujarat",
});

export default function GujaratHubPage() {
  const gujaratProjects = PROJECTS.filter((p) => GUJARAT_HUB.projectSlugs.includes(p.slug));
  const gujaratProducts = PRODUCTS.filter((p) => GUJARAT_HUB.productSlugs.includes(p.slug));
  const gujaratServices = SERVICES.filter((s) => GUJARAT_HUB.serviceSlugs.includes(s.slug));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Gujarat", href: "/gujarat" }]}
        title={GUJARAT_HUB.h1}
        summary={GUJARAT_HUB.summary}
        icon="factory"
      >
        <Button asChild size="lg">
          <Link href="/request-a-quote">Request a quote</Link>
        </Button>
        <Button asChild size="lg" variant="ghostDark">
          <Link href="/manufacturing-capacity">Manufacturing Capacity</Link>
        </Button>
        {SITE.phones.map((p) => (
          <Button key={p.tel} asChild size="lg" variant="ghostDark">
            <a href={`tel:${p.tel}`}>Call {p.display}</a>
          </Button>
        ))}
      </PageHeader>

      <div className="container-x space-y-16 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            {GUJARAT_HUB.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-4 max-w-[70ch] text-[16.5px] leading-[1.7] text-graphite dark:text-slate-300">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <aside className="space-y-5 self-start rounded-xl border border-line bg-ice p-6 dark:border-line-dark dark:bg-[#0a1c32]/90">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-ink dark:text-cyan">
              Gujarat Service Corridors
            </p>
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
              Dedicated regional guides
            </h2>
            <ul className="space-y-3">
              {GUJARAT_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/gujarat/${city.slug}`}
                    className="block rounded-lg border border-line bg-white p-4 transition-colors hover:border-cyan dark:border-line-dark dark:bg-navy-900 dark:hover:border-cyan"
                  >
                    <span className="block font-display text-lg font-bold text-navy dark:text-white">{city.name}</span>
                    <span className="mt-1 block text-xs font-medium text-steel dark:text-cyan">{city.regionLabel}</span>
                    <span className="mt-1.5 block text-sm text-graphite dark:text-slate-300">{city.summary}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="block rounded-lg border border-line bg-white p-4 transition-colors hover:border-cyan dark:border-line-dark dark:bg-navy-900 dark:hover:border-cyan"
                >
                  <span className="block font-display text-lg font-bold text-navy dark:text-white">Ahmedabad HQ &amp; Services</span>
                  <span className="mt-1 block text-xs font-medium text-steel dark:text-cyan">Odhav Industrial Estate Plant</span>
                  <span className="mt-1.5 block text-sm text-graphite dark:text-slate-300">
                    Explore HVAC design, fabrication, commissioning and AMC in Ahmedabad.
                  </span>
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <section aria-labelledby="gujarat-products-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="gujarat-products-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Manufactured HVAC &amp; biogas equipment
            </h2>
            <Link href="/products" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Products &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gujaratProducts.map((p) => (
              <StaggerItem key={p.slug}>
                <ItemCard href={`/products/${p.slug}`} icon={p.icon} title={p.name} summary={p.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="gujarat-services-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="gujarat-services-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Engineering &amp; contracting services
            </h2>
            <Link href="/services" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Services &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2">
            {gujaratServices.map((s) => (
              <StaggerItem key={s.slug}>
                <ItemCard href={`/services/${s.slug}`} icon={s.icon} title={s.name} summary={s.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="gujarat-industries-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="gujarat-industries-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Industries served in Gujarat
            </h2>
            <Link href="/industries" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Industries &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((i) => (
              <StaggerItem key={i.slug}>
                <ItemCard href={`/industries/${i.slug}`} icon={i.icon} title={i.name} summary={i.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="gujarat-projects-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="gujarat-projects-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Completed projects across Gujarat
            </h2>
            <Link href="/projects" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Projects &rarr;
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gujaratProjects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </section>

        <div className="border-t border-line pt-12 dark:border-line-dark">
          <FaqSection faqs={GUJARAT_HUB.faqs} title="Frequently asked questions across Gujarat" />
        </div>
      </div>

      <QuoteCta />
      <JsonLd
        data={[
          hvacBusinessSchema(),
          webPageSchema({
            path: "/gujarat",
            name: GUJARAT_HUB.seoTitle,
            description: GUJARAT_HUB.metaDescription,
          }),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Gujarat", href: "/gujarat" },
          ]),
          itemListSchema({
            name: "Airsol Gujarat HVAC Coverage",
            items: GUJARAT_CITIES.map((c) => ({ name: c.name, href: `/gujarat/${c.slug}` })),
          }),
        ]}
      />
    </>
  );
}
