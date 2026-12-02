import Link from "next/link";
import { PROJECTS } from "@content/projects";
import { ClientLogo } from "@/components/sections/client-logo";

/**
 * Infinite auto-scrolling marquee of client logos & names with transparent CSS mask.
 * Pauses on hover and focus; static under reduced motion.
 */
export function ClientMarquee() {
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
