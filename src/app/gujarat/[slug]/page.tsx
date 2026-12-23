import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUJARAT_CITIES, getGujaratCity } from "@content/gujarat";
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
import { QuoteSection } from "@/components/sections/quote-section";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, hvacBusinessSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUJARAT_CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gujarat/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const city = getGujaratCity(slug);
  if (!city) return {};
  return pageMetadata({
    title: city.seoTitle,
    description: city.metaDescription,
    path: `/gujarat/${city.slug}`,
  });
}

export default async function GujaratCityPage({ params }: PageProps<"/gujarat/[slug]">) {
  const { slug } = await params;
  const city = getGujaratCity(slug);
  if (!city) notFound();

  const industries = INDUSTRIES.filter((i) => city.industrySlugs.includes(i.slug));
  const products = PRODUCTS.filter((p) => city.productSlugs.includes(p.slug));
  const services = SERVICES.filter((s) => city.serviceSlugs.includes(s.slug));
  const projects = PROJECTS.filter((p) => city.projectSlugs.includes(p.slug));

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Gujarat", href: "/gujarat" },
          { label: city.short, href: `/gujarat/${city.slug}` },
        ]}
        title={city.h1}
        summary={city.summary}
        icon="factory"
      >
        <Button asChild size="lg">
          <Link href="#quote-title">Request a quote</Link>
        </Button>
        {SITE.phones.map((p) => (
          <Button key={p.tel} asChild size="lg" variant="ghostDark">
            <a href={`tel:${p.tel}`}>Call {p.display}</a>
          </Button>
        ))}
      </PageHeader>

      <div className="container-x space-y-16 py-14">
        <div className="space-y-10">
          {city.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="mt-4 max-w-[72ch] text-[16.5px] leading-[1.7] text-graphite dark:text-slate-300">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <section aria-labelledby="city-industries-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="city-industries-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Industries served in {city.name}
            </h2>
            <Link href="/industries" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Industries &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <StaggerItem key={i.slug}>
                <ItemCard href={`/industries/${i.slug}`} icon={i.icon} title={i.name} summary={i.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="city-products-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="city-products-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Relevant HVAC products manufactured by Airsol
            </h2>
            <Link href="/products" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Products &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <StaggerItem key={p.slug}>
                <ItemCard href={`/products/${p.slug}`} icon={p.icon} title={p.name} summary={p.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="city-services-title">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="city-services-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Services for {city.name} projects
            </h2>
            <Link href="/services" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
              All Services &rarr;
            </Link>
          </div>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <ItemCard href={`/services/${s.slug}`} icon={s.icon} title={s.name} summary={s.summary} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {projects.length > 0 ? (
          <section aria-labelledby="city-projects-title">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="city-projects-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
                Relevant projects &amp; clients
              </h2>
              <Link href="/projects" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
                All Projects &rarr;
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="border-t border-line pt-12 dark:border-line-dark">
          <FaqSection faqs={city.faqs} />
        </div>
      </div>

      <QuoteSection projectType={city.quoteProjectType} subject={city.quoteSubject} />
      <JsonLd
        data={[
          hvacBusinessSchema(),
          webPageSchema({
            path: `/gujarat/${city.slug}`,
            name: city.seoTitle,
            description: city.metaDescription,
          }),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Gujarat", href: "/gujarat" },
            { label: city.short, href: `/gujarat/${city.slug}` },
          ]),
        ]}
      />
    </>
  );
}
