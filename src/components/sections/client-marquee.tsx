"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PROJECTS } from "@content/projects";
import { ClientLogo } from "@/components/sections/client-logo";

const subscribe = () => () => {};

/**
 * Infinite auto-scrolling marquee of client logos & names with transparent CSS mask.
 * Renders a compact marquee container on SSR to keep initial HTML token weight small,
 * then populates the full duplicated logo track on client hydration.
 */
export function ClientMarquee() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!hydrated) {
    return (
      <div
        className="marquee relative overflow-hidden py-3"
        aria-label="Clients"
      >
        <div className="flex items-center gap-6 overflow-hidden whitespace-nowrap text-sm font-semibold text-navy/80 dark:text-slate-300">
          {PROJECTS.slice(0, 12).map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="shrink-0">
              {p.client}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const items = [...PROJECTS, ...PROJECTS];

  return (
    <div
      className="marquee group relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label="Clients"
    >
      <ul className="marquee-track flex w-max items-center gap-10" style={{ animationDuration: "85s" }}>
        {items.map((p, i) => (
          <li key={`${p.slug}-${i}`} aria-hidden={i >= PROJECTS.length ? true : undefined}>
            <Link
              href={`/projects/${p.slug}`}
              tabIndex={i >= PROJECTS.length ? -1 : undefined}
              className="inline-flex items-center opacity-80 transition-all duration-300 hover:scale-105 hover:opacity-100"
            >
              <ClientLogo slug={p.slug} client={p.client} size="sm" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
