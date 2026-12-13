declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getGaId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  return /^(G|GT|AW|DC)-[A-Z0-9]+$/i.test(raw) ? raw : null;
}

export function trackEvent(name: string, params?: Record<string, string | number | boolean | undefined>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params ?? {});
}
