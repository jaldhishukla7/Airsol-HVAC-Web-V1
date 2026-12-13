"use client";

import { useEffect } from "react";
import { AIRNOX } from "@content/airnox";
import { INSTALLED_MACHINERY, MANUFACTURING_CAPABILITIES, MANUFACTURING_SPACE } from "@content/manufacturing";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS, SECTORS, getSector } from "@content/projects";
import { SERVICES } from "@content/services";
import { PROJECT_TYPES } from "@content/types";
import {
  airflowFromAch,
  cfmToCmh,
  cmhToCfm,
  cmhToLps,
  cmhToM3s,
  kitchenExhaust,
  type CookingDuty,
  type HoodStyle,
  type LengthUnit,
} from "@/lib/calculators";
import { quoteSchema } from "@/lib/quote-schema";
import { LOCATIONS, SITE } from "@/lib/site";
import type { WebMcpToolDefinition, WebMcpToolResult } from "@/types/webmcp";

const SUBMITTED_QUOTES_KEY = "airsol-webmcp-submitted-quotes";
const inFlightQuotes = new Set<string>();
const submittedQuotes = new Map<string, string>();

function okJson(data: unknown): WebMcpToolResult {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
}

function errJson(data: unknown): WebMcpToolResult {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], isError: true };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function quoteFingerprint(input: {
  email: string;
  phone: string;
  projectType: string;
  message: string;
}): string {
  return [
    input.email.trim().toLowerCase(),
    input.phone.replace(/[\s\-()]/g, ""),
    input.projectType.trim(),
    input.message.trim().toLowerCase().replace(/\s+/g, " "),
  ].join("|");
}

function getPreviousSubmission(fingerprint: string): string | undefined {
  const mem = submittedQuotes.get(fingerprint);
  if (mem) return mem;
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.sessionStorage.getItem(SUBMITTED_QUOTES_KEY);
    if (!raw) return undefined;
    const stored = JSON.parse(raw) as Record<string, string>;
    if (typeof stored?.[fingerprint] === "string") {
      submittedQuotes.set(fingerprint, stored[fingerprint]);
      return stored[fingerprint];
    }
  } catch {
    // Ignore storage read restrictions
  }
  return undefined;
}

function recordSubmission(fingerprint: string, reference: string): void {
  submittedQuotes.set(fingerprint, reference);
  if (typeof window === "undefined") return;
  try {
    const raw = window.sessionStorage.getItem(SUBMITTED_QUOTES_KEY);
    const stored = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    stored[fingerprint] = reference;
    window.sessionStorage.setItem(SUBMITTED_QUOTES_KEY, JSON.stringify(stored));
  } catch {
    // Ignore storage write restrictions
  }
}

function buildAirsolTools(): WebMcpToolDefinition[] {
  const projectTypeEnums = PROJECT_TYPES.map((p) => p.value);
  const sectorEnums = ["all", ...SECTORS.map((s) => s.id)];

  return [
    {
      name: "get_company_information",
      description:
        "Get Airsol HVAC Industry's verified company profile, manufacturer positioning, tagline, official phones, email, Instagram, Ahmedabad facility address, manufacturing capacity & machinery, and markets served (India, UAE, USA). Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          section: {
            type: "string",
            enum: ["all", "overview", "contact", "locations", "markets", "capacity"],
            description: "Optional section to retrieve (defaults to 'all').",
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (args) => {
        if (args !== undefined && !isPlainObject(args)) {
          return errJson({ ok: false, error: "Invalid arguments: expected an object." });
        }
        const rawSection = args?.section;
        const allowedSections = ["all", "overview", "contact", "locations", "markets", "capacity"];
        if (
          rawSection !== undefined &&
          (typeof rawSection !== "string" || !allowedSections.includes(rawSection))
        ) {
          return errJson({
            ok: false,
            error: "Invalid 'section'. Allowed values: 'all', 'overview', 'contact', 'locations', 'markets', 'capacity'.",
          });
        }
        const section = (rawSection as string | undefined) ?? "all";
        const include = (key: string) => section === "all" || section === key;

        return okJson({
          ...(include("overview")
            ? {
                overview: {
                  name: SITE.name,
                  legalName: SITE.legalName,
                  positioning: SITE.positioning,
                  tagline: SITE.tagline,
                  url: SITE.url,
                  certifications: SITE.certifications.details,
                  memberships: SITE.memberships,
                },
              }
            : {}),
          ...(include("contact")
            ? {
                contact: {
                  email: SITE.email,
                  emails: SITE.emails,
                  phones: SITE.phones.map((p) => ({ display: p.display, tel: p.tel })),
                  instagram: SITE.instagram.url,
                },
              }
            : {}),
          ...(include("locations")
            ? {
                locations: LOCATIONS.map((loc) => ({
                  id: loc.id,
                  label: loc.label,
                  role: loc.role,
                  address: loc.addressLines.join(", "),
                  mapUrl: loc.mapUrl,
                })),
              }
            : {}),
          ...(include("markets")
            ? {
                markets: SITE.markets,
              }
            : {}),
          ...(include("capacity")
            ? {
                capacity: {
                  url: "/manufacturing-capacity",
                  location: "Odhav Industrial Estate, Ahmedabad, Gujarat, India",
                  floorSpace: MANUFACTURING_SPACE,
                  capabilities: MANUFACTURING_CAPABILITIES,
                  machinery: INSTALLED_MACHINERY,
                },
              }
            : {}),
        });
      },
    },
    {
      name: "get_hvac_services",
      description:
        "Retrieve Airsol HVAC Industry's engineering & contracting services (and optionally its in-house manufactured HVAC product lines) from published site data. Supports optional keyword filtering or exact slug lookup. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            maxLength: 80,
            description: "Optional exact service slug for full specifications, applications, and FAQs.",
          },
          query: {
            type: "string",
            maxLength: 100,
            description: "Optional keyword filter (e.g. 'cleanroom', 'kitchen', 'ventilation', 'amc').",
          },
          includeProducts: {
            type: "boolean",
            description: "Set true to also list Airsol's manufactured HVAC equipment lines.",
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (args) => {
        if (args !== undefined && !isPlainObject(args)) {
          return errJson({ ok: false, error: "Invalid arguments: expected an object." });
        }
        if (args?.slug !== undefined && typeof args.slug !== "string") {
          return errJson({ ok: false, error: "Invalid 'slug': expected string." });
        }
        if (args?.query !== undefined && (typeof args.query !== "string" || args.query.length > 100)) {
          return errJson({ ok: false, error: "Invalid 'query': expected string up to 100 characters." });
        }
        if (args?.includeProducts !== undefined && typeof args.includeProducts !== "boolean") {
          return errJson({ ok: false, error: "Invalid 'includeProducts': expected boolean." });
        }

        const slug = typeof args?.slug === "string" ? args.slug.trim() : "";
        if (slug) {
          const service = SERVICES.find((s) => s.slug === slug);
          if (!service) {
            return errJson({
              ok: false,
              error: `Unknown service slug '${slug}'.`,
              availableSlugs: SERVICES.map((s) => s.slug),
            });
          }
          return okJson({
            service: {
              slug: service.slug,
              name: service.name,
              short: service.short,
              summary: service.summary,
              url: `/services/${service.slug}`,
              quoteProjectType: service.quoteProjectType,
              specs: service.specs,
              selectionInputs: service.selectionInputs,
              applications: service.applications,
              faqs: service.faqs,
            },
          });
        }

        const query = typeof args?.query === "string" ? args.query.trim().toLowerCase() : "";
        const matches = (...fields: (string | undefined)[]) =>
          !query || fields.some((f) => f?.toLowerCase().includes(query));

        const services = SERVICES.filter((s) =>
          matches(s.name, s.short, s.summary, s.slug, ...s.applications),
        ).map((s) => ({
          slug: s.slug,
          name: s.name,
          short: s.short,
          summary: s.summary,
          quoteProjectType: s.quoteProjectType,
          url: `/services/${s.slug}`,
        }));

        const includeProducts = args?.includeProducts === true;
        return okJson({
          count: services.length,
          services,
          ...(includeProducts
            ? {
                products: [
                  ...PRODUCTS.filter((p) => matches(p.name, p.short, p.summary, p.slug)).map((p) => ({
                    slug: p.slug,
                    name: p.name,
                    summary: p.summary,
                    quoteProjectType: p.quoteProjectType,
                    url: `/products/${p.slug}`,
                  })),
                  ...PRODUCT_EXTRAS.filter((p) => matches(p.name, p.summary)).map((p) => ({
                    name: p.name,
                    summary: p.summary,
                    url: p.href,
                  })),
                  ...(matches("airnox", AIRNOX.brand, AIRNOX.subtitle, ...AIRNOX.categories.map((c) => c.name))
                    ? [
                        {
                          slug: "airnox",
                          name: AIRNOX.brand,
                          summary: AIRNOX.heroSummary,
                          url: "/products/airnox",
                        },
                      ]
                    : []),
                ],
              }
            : {}),
        });
      },
    },
    {
      name: "get_project_types",
      description:
        "List the valid HVAC, cleanroom, ductwork, fire safety, AirnoX, and biogas drying projectType options accepted when requesting a quotation from Airsol. Read-only.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (args) => {
        if (args !== undefined && (!isPlainObject(args) || Object.keys(args).length > 0)) {
          return errJson({ ok: false, error: "get_project_types takes no input parameters." });
        }
        return okJson({
          projectTypes: PROJECT_TYPES.map((pt) => ({ value: pt.value, label: pt.label })),
        });
      },
    },
    {
      name: "get_project_details",
      description:
        "Browse Airsol client installations by sector or keyword, or look up detailed HVAC scope, systems installed, sector, and location for a specific project slug. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            maxLength: 80,
            description: "Exact project slug (e.g. 'apollo-cvhf', 'indian-oil', 'club-mahindra').",
          },
          sector: {
            type: "string",
            enum: sectorEnums,
            description: "Optional sector filter.",
          },
          query: {
            type: "string",
            maxLength: 100,
            description: "Optional keyword matching client name, city/location, or systems installed.",
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (args) => {
        if (args !== undefined && !isPlainObject(args)) {
          return errJson({ ok: false, error: "Invalid arguments: expected an object." });
        }
        if (args?.slug !== undefined && typeof args.slug !== "string") {
          return errJson({ ok: false, error: "Invalid 'slug': expected string." });
        }
        if (args?.sector !== undefined && (typeof args.sector !== "string" || !sectorEnums.includes(args.sector))) {
          return errJson({
            ok: false,
            error: `Invalid 'sector'. Allowed values: ${sectorEnums.join(", ")}.`,
          });
        }
        if (args?.query !== undefined && (typeof args.query !== "string" || args.query.length > 100)) {
          return errJson({ ok: false, error: "Invalid 'query': expected string up to 100 characters." });
        }

        const slug = typeof args?.slug === "string" ? args.slug.trim() : "";
        if (slug) {
          const project = PROJECTS.find((p) => p.slug === slug);
          if (!project) {
            return errJson({
              ok: false,
              error: `Unknown project slug '${slug}'.`,
              availableSlugs: PROJECTS.map((p) => p.slug),
            });
          }
          const sector = getSector(project.sector);
          return okJson({
            project: {
              slug: project.slug,
              client: project.client,
              sector: { id: sector.id, label: sector.label },
              subtitle: project.subtitle,
              location: project.location,
              year: project.year,
              overview: project.overview,
              scope: project.scope,
              equipment: project.equipment,
              designCriteria: project.designCriteria,
              outcome: project.outcome,
              url: `/projects/${project.slug}`,
            },
          });
        }

        const sectorFilter = typeof args?.sector === "string" ? args.sector : "all";
        const query = typeof args?.query === "string" ? args.query.trim().toLowerCase() : "";
        const filtered = PROJECTS.filter((p) => {
          if (sectorFilter !== "all" && p.sector !== sectorFilter) return false;
          if (!query) return true;
          return [p.client, p.subtitle, p.location, p.overview, ...(p.equipment ?? []), ...(p.scope ?? [])]
            .filter(Boolean)
            .some((text) => text!.toLowerCase().includes(query));
        });

        return okJson({
          count: filtered.length,
          sectors: SECTORS.map((s) => ({ id: s.id, label: s.label })),
          projects: filtered.map((p) => ({
            slug: p.slug,
            client: p.client,
            sector: p.sector,
            subtitle: p.subtitle,
            location: p.location,
            equipment: p.equipment,
            scope: p.scope,
            url: `/projects/${p.slug}`,
          })),
        });
      },
    },
    {
      name: "request_quotation",
      description:
        "Submit a project quotation enquiry to Airsol HVAC Industry via /api/quote.php. IMPORTANT: Always confirm all details with the customer first and set confirmed=true ONLY after explicit user confirmation.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Customer full name (2-80 chars)." },
          company: { type: "string", description: "Company or organization name (optional)." },
          phone: { type: "string", description: "Contact phone with country code, e.g. '+91 98765 43210'." },
          email: { type: "string", description: "Valid contact email address." },
          projectType: {
            type: "string",
            enum: projectTypeEnums,
            description: "One of the valid project types returned by get_project_types.",
          },
          productCategory: { type: "string", description: "Optional equipment/product category slug or name." },
          quantity: { type: "string", description: "Optional unit count or batch quantity." },
          area: { type: "string", description: "Optional facility area in sq ft as numeric string (e.g. '2500')." },
          city: { type: "string", description: "Optional project city." },
          country: { type: "string", description: "Optional project or buyer country." },
          message: { type: "string", description: "Project requirements and engineering notes (10-4000 chars)." },
          confirmed: {
            type: "boolean",
            description: "Must be true ONLY after the customer has explicitly reviewed and approved submission.",
          },
        },
        required: ["name", "phone", "email", "projectType", "message", "confirmed"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false, consequentialHint: true, idempotentHint: false },
      execute: async (args) => {
        if (!isPlainObject(args)) {
          return errJson({ ok: false, error: "Invalid arguments: expected an object." });
        }

        const stringOrUndefined = (val: unknown, fallback = "") =>
          val === undefined ? fallback : typeof val === "string" ? val : val;

        const parsed = quoteSchema.safeParse({
          name: stringOrUndefined(args.name),
          company: stringOrUndefined(args.company),
          phone: stringOrUndefined(args.phone),
          email: stringOrUndefined(args.email),
          projectType: stringOrUndefined(args.projectType),
          productCategory: stringOrUndefined(args.productCategory),
          quantity: stringOrUndefined(args.quantity),
          area: stringOrUndefined(args.area),
          city: stringOrUndefined(args.city),
          country: stringOrUndefined(args.country),
          message: stringOrUndefined(args.message),
          website: "",
          source: typeof window !== "undefined" ? `${window.location.pathname} (WebMCP)` : "WebMCP",
        });

        if (!parsed.success) {
          return errJson({
            ok: false,
            error: "Validation failed.",
            fieldErrors: parsed.error.flatten().fieldErrors,
          });
        }

        if (args.confirmed !== true) {
          return errJson({
            ok: false,
            confirmationRequired: true,
            preview: {
              name: parsed.data.name,
              company: parsed.data.company || undefined,
              phone: parsed.data.phone,
              email: parsed.data.email,
              projectType: parsed.data.projectType,
              productCategory: parsed.data.productCategory || undefined,
              quantity: parsed.data.quantity || undefined,
              area: parsed.data.area || undefined,
              city: parsed.data.city || undefined,
              country: parsed.data.country || undefined,
              message: parsed.data.message,
            },
            error:
              "Explicit customer confirmation is required before submitting. Show the preview above to the user and call request_quotation again with confirmed: true only after they confirm.",
          });
        }

        const fingerprint = quoteFingerprint(parsed.data);
        const existingRef = getPreviousSubmission(fingerprint);
        if (existingRef) {
          return errJson({
            ok: false,
            duplicate: true,
            reference: existingRef,
            error: `Duplicate submission blocked. An identical quotation request was already submitted (reference: ${existingRef}).`,
          });
        }
        if (inFlightQuotes.has(fingerprint)) {
          return errJson({
            ok: false,
            duplicate: true,
            error: "This quotation request is already being submitted.",
          });
        }

        inFlightQuotes.add(fingerprint);
        try {
          const res = await fetch("/api/quote.php", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(parsed.data),
          });
          type QuoteApiResponse = {
            ok?: boolean;
            reference?: string;
            error?: string;
            fieldErrors?: Record<string, string>;
          };
          const parsedBody = (await res.json().catch(() => null)) as QuoteApiResponse | null;
          if (!res.ok || !parsedBody || typeof parsedBody.ok !== "boolean") {
            return errJson({
              ok: false,
              error: `Quotation service unavailable (${res.status}). Please try again or email ${SITE.email}.`,
            });
          }
          if (!parsedBody.ok) {
            return errJson({
              ok: false,
              error: parsedBody.error ?? "Quotation validation failed.",
              ...(parsedBody.fieldErrors ? { fieldErrors: parsedBody.fieldErrors } : {}),
            });
          }
          if (parsedBody.reference) {
            recordSubmission(fingerprint, parsedBody.reference);
          }
          return okJson({ ok: true, reference: parsedBody.reference });
        } catch {
          return errJson({
            ok: false,
            error: `Could not reach quotation endpoint. Please retry or email ${SITE.email}.`,
          });
        } finally {
          inFlightQuotes.delete(fingerprint);
        }
      },
    },
    {
      name: "calculate_hvac_airflow",
      description:
        "Run preliminary HVAC engineering airflow calculations: CFM/CMH conversion, room supply airflow from dimensions and ACH, or commercial kitchen hood exhaust estimate. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          mode: {
            type: "string",
            enum: ["convert", "ach", "kitchen_exhaust"],
            description: "Calculation formula: 'convert', 'ach', or 'kitchen_exhaust'.",
          },
          airflow: { type: "number", description: "Positive numeric airflow for mode='convert'." },
          unit: {
            type: "string",
            enum: ["cfm", "cmh", "ft", "m"],
            description: "'cfm' or 'cmh' for convert; 'ft' or 'm' for ach and kitchen_exhaust.",
          },
          length: { type: "number", description: "Room length (ach) or hood length (kitchen_exhaust)." },
          width: { type: "number", description: "Room width (ach)." },
          height: { type: "number", description: "Room height (ach)." },
          ach: { type: "number", description: "Air changes per hour (ach)." },
          hoodStyle: {
            type: "string",
            enum: ["wall", "single-island", "double-island"],
            description: "Canopy hood style for kitchen_exhaust.",
          },
          duty: {
            type: "string",
            enum: ["light", "medium", "heavy", "extra-heavy"],
            description: "Cooking duty for kitchen_exhaust.",
          },
        },
        required: ["mode"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (args) => {
        if (!isPlainObject(args)) {
          return errJson({ ok: false, error: "Invalid arguments: expected an object." });
        }
        const mode = args.mode;
        if (mode === "convert") {
          const val = Number(args.airflow);
          const unit = args.unit === "cmh" ? "cmh" : "cfm";
          if (!Number.isFinite(val) || val <= 0) {
            return errJson({ ok: false, error: "Provide a positive numeric 'airflow' value." });
          }
          const cfm = unit === "cfm" ? val : cmhToCfm(val);
          const cmh = unit === "cmh" ? val : cfmToCmh(val);
          return okJson({
            cfm: Number(cfm.toFixed(2)),
            cmh: Number(cmh.toFixed(2)),
            m3s: Number(cmhToM3s(cmh).toFixed(4)),
            lps: Number(cmhToLps(cmh).toFixed(2)),
          });
        }
        if (mode === "ach") {
          const length = Number(args.length);
          const width = Number(args.width);
          const height = Number(args.height);
          const ach = Number(args.ach);
          const unit: LengthUnit = args.unit === "m" ? "m" : "ft";
          if ([length, width, height, ach].some((n) => !Number.isFinite(n) || n <= 0)) {
            return errJson({ ok: false, error: "Provide positive numbers for length, width, height, and ach." });
          }
          const res = airflowFromAch({ length, width, height, ach, unit });
          return okJson({
            volumeFt3: Number(res.volumeFt3.toFixed(2)),
            volumeM3: Number(res.volumeM3.toFixed(2)),
            cfm: Number(res.cfm.toFixed(2)),
            cmh: Number(res.cmh.toFixed(2)),
          });
        }
        if (mode === "kitchen_exhaust") {
          const length = Number(args.length);
          const unit: LengthUnit = args.unit === "m" ? "m" : "ft";
          const style = (["wall", "single-island", "double-island"].includes(String(args.hoodStyle))
            ? args.hoodStyle
            : "wall") as HoodStyle;
          const duty = (["light", "medium", "heavy", "extra-heavy"].includes(String(args.duty))
            ? args.duty
            : "medium") as CookingDuty;
          if (!Number.isFinite(length) || length <= 0) {
            return errJson({ ok: false, error: "Provide a positive numeric hood 'length'." });
          }
          const res = kitchenExhaust({ length, unit, style, duty });
          return okJson({
            lengthFt: Number(res.lengthFt.toFixed(2)),
            rateCfmPerFt: res.rate,
            sides: res.sides,
            cfm: Number(res.cfm.toFixed(2)),
            cmh: Number(res.cmh.toFixed(2)),
          });
        }
        return errJson({ ok: false, error: "Unsupported mode. Use 'convert', 'ach', or 'kitchen_exhaust'." });
      },
    },
  ];
}

export function WebMcpTools() {
  useEffect(() => {
    const targets = Array.from(
      new Set(
        [
          typeof document !== "undefined" ? document.modelContext : undefined,
          typeof navigator !== "undefined" ? navigator.modelContext : undefined,
        ].filter((ctx): ctx is NonNullable<typeof ctx> => !!ctx && typeof ctx.registerTool === "function"),
      ),
    );
    if (targets.length === 0) return;

    let cancelled = false;
    const tools = buildAirsolTools();
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const registrations: { ctx: (typeof targets)[number]; name: string }[] = [];

    for (const ctx of targets) {
      for (const tool of tools) {
        const invoke = () => {
          if (!controller) return ctx.registerTool(tool);
          try {
            return ctx.registerTool(tool, { signal: controller.signal });
          } catch {
            return ctx.registerTool(tool);
          }
        };

        try {
          Promise.resolve(invoke())
            .then(() => {
              if (cancelled) {
                try {
                  Promise.resolve(ctx.unregisterTool?.(tool.name)).catch(() => {});
                } catch {
                  // Ignore cleanup errors
                }
                return;
              }
              registrations.push({ ctx, name: tool.name });
            })
            .catch(() => {
              // Ignore async duplicate registration or permission errors
            });
        } catch {
          // Ignore synchronous duplicate registration or unsupported browser errors
        }
      }
    }

    return () => {
      cancelled = true;
      controller?.abort();
      for (const { ctx, name } of registrations) {
        if (typeof ctx.unregisterTool !== "function") continue;
        try {
          Promise.resolve(ctx.unregisterTool(name)).catch(() => {});
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  return null;
}
