"use client";

import { useEffect } from "react";
import { AIRNOX } from "@content/airnox";
import { INDUSTRIES } from "@content/industries";
import { PRODUCTS, PRODUCT_EXTRAS } from "@content/products";
import { PROJECTS } from "@content/projects";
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

function okJson(data: unknown): WebMcpToolResult {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
}

function errJson(data: unknown): WebMcpToolResult {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], isError: true };
}

function buildAirsolTools(): WebMcpToolDefinition[] {
  const projectTypeEnums = PROJECT_TYPES.map((p) => p.value);

  return [
    {
      name: "search_airsol_catalog",
      description:
        "Search Airsol HVAC Industry's products (AHUs, ducting, HEPA filtration, blowers, air washers, dust collectors, biogas dehumidifiers & dryers, AirnoX metal urban furniture), engineering services, target industries, and client projects.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Optional keyword filter (e.g. 'biogas', 'ahu', 'cleanroom', 'club mahindra'). Omit or leave empty for full category listing.",
          },
          category: {
            type: "string",
            enum: ["all", "products", "services", "industries", "projects", "airnox"],
            description: "Optional catalog section to search.",
          },
        },
      },
      execute: (args) => {
        const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
        const category = typeof args.category === "string" ? args.category : "all";
        const matches = (...fields: (string | undefined)[]) =>
          !query || fields.some((f) => f?.toLowerCase().includes(query));

        const include = (key: string) => category === "all" || category === key;

        return okJson({
          products: include("products")
            ? [
                ...PRODUCTS.filter((p) => matches(p.name, p.short, p.summary, p.slug)).map((p) => ({
                  name: p.name,
                  slug: p.slug,
                  url: `/products/${p.slug}`,
                  summary: p.summary,
                })),
                ...PRODUCT_EXTRAS.filter((p) => matches(p.name, p.summary)).map((p) => ({
                  name: p.name,
                  url: p.href,
                  summary: p.summary,
                })),
              ]
            : undefined,
          airnox: include("airnox")
            ? AIRNOX.categories
                .filter((item) => matches(item.name, item.tag, item.summary, item.applications))
                .map((item) => ({
                  name: item.name,
                  category: item.tag,
                  materials: item.materials,
                  url: `/products/airnox#${item.id}`,
                  summary: item.summary,
                }))
            : undefined,
          services: include("services")
            ? SERVICES.filter((s) => matches(s.name, s.short, s.summary, s.slug)).map((s) => ({
                name: s.name,
                slug: s.slug,
                url: `/services/${s.slug}`,
                summary: s.summary,
              }))
            : undefined,
          industries: include("industries")
            ? INDUSTRIES.filter((i) => matches(i.name, i.summary, i.slug)).map((i) => ({
                name: i.name,
                slug: i.slug,
                url: `/industries/${i.slug}`,
                summary: i.summary,
              }))
            : undefined,
          projects: include("projects")
            ? PROJECTS.filter((p) => matches(p.client, p.subtitle, p.sector, p.location, p.slug)).map((p) => ({
                client: p.client,
                slug: p.slug,
                sector: p.sector,
                subtitle: p.subtitle,
                location: p.location,
                url: `/projects/${p.slug}`,
              }))
            : undefined,
        });
      },
    },
    {
      name: "calculate_hvac_airflow",
      description:
        "Run Airsol preliminary HVAC engineering calculations: convert between CFM and CMH, compute room supply airflow from dimensions and ACH, or estimate commercial kitchen hood exhaust airflow.",
      inputSchema: {
        type: "object",
        properties: {
          mode: {
            type: "string",
            enum: ["convert", "ach", "kitchen_exhaust"],
            description: "Calculation formula: 'convert' (CFM/CMH), 'ach' (room airflow), or 'kitchen_exhaust'.",
          },
          airflow: { type: "number", description: "Numeric airflow value for mode='convert'." },
          unit: {
            type: "string",
            enum: ["cfm", "cmh", "ft", "m"],
            description: "Unit: 'cfm' or 'cmh' for convert; 'ft' or 'm' for ach and kitchen_exhaust.",
          },
          length: { type: "number", description: "Room length (ach) or hood length (kitchen_exhaust)." },
          width: { type: "number", description: "Room width (ach)." },
          height: { type: "number", description: "Room ceiling height (ach)." },
          ach: { type: "number", description: "Target air changes per hour (ach)." },
          hoodStyle: {
            type: "string",
            enum: ["wall", "single-island", "double-island"],
            description: "Canopy hood style for kitchen_exhaust.",
          },
          duty: {
            type: "string",
            enum: ["light", "medium", "heavy", "extra-heavy"],
            description: "Cooking duty classification for kitchen_exhaust.",
          },
        },
        required: ["mode"],
      },
      execute: (args) => {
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
    {
      name: "get_airsol_contact_and_locations",
      description:
        "Get Airsol HVAC Industry's phone numbers, email, Instagram profile, Ahmedabad manufacturing address, and international service markets.",
      inputSchema: {
        type: "object",
        properties: {},
      },
      execute: () =>
        okJson({
          company: SITE.name,
          tagline: SITE.tagline,
          email: SITE.email,
          phones: SITE.phones.map((p) => p.display),
          instagram: SITE.instagram.url,
          markets: SITE.markets,
          locations: LOCATIONS.map((loc) => ({
            label: loc.label,
            role: loc.role,
            address: loc.addressLines.join(", "),
            mapUrl: loc.mapUrl,
          })),
        }),
    },
    {
      name: "request_hvac_quote",
      description:
        "Submit a project quotation inquiry to Airsol HVAC Industry's engineering sales team for AHUs, ducting, cleanrooms, ventilation, fire safety, AirnoX urban furniture, or biogas drying systems.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Contact person full name (2-80 chars)." },
          company: { type: "string", description: "Company or organization name (optional)." },
          phone: { type: "string", description: "Phone number with country code, e.g. '+91 98765 43210'." },
          email: { type: "string", description: "Valid contact email address." },
          projectType: {
            type: "string",
            enum: projectTypeEnums,
            description: "Project category matching Airsol's quote options.",
          },
          area: { type: "string", description: "Optional facility area in sq ft as numeric string." },
          city: { type: "string", description: "Optional project city / country." },
          message: { type: "string", description: "Project requirements and technical notes (min 10 chars)." },
        },
        required: ["name", "phone", "email", "projectType", "message"],
      },
      execute: async (args) => {
        const parsed = quoteSchema.safeParse({
          name: args.name ?? "",
          company: args.company ?? "",
          phone: args.phone ?? "",
          email: args.email ?? "",
          projectType: args.projectType ?? "",
          area: args.area ?? "",
          city: args.city ?? "",
          message: args.message ?? "",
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

        try {
          const res = await fetch("/api/quote.php", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(parsed.data),
          });
          const data = (await res.json()) as { ok?: boolean; reference?: string; error?: string };
          if (!res.ok || !data?.ok) {
            return errJson({ ok: false, error: data?.error ?? `Request failed (${res.status})` });
          }
          return okJson(data);
        } catch (error) {
          return errJson({
            ok: false,
            error: error instanceof Error ? error.message : "Failed to reach quote endpoint.",
          });
        }
      },
    },
  ];
}

export function WebMcpTools() {
  useEffect(() => {
    const modelContext = navigator.modelContext ?? document.modelContext;
    if (!modelContext?.registerTool) return;

    const registered: string[] = [];
    for (const tool of buildAirsolTools()) {
      try {
        modelContext.registerTool(tool);
        registered.push(tool.name);
      } catch {
        // Ignore duplicate tool errors across hot reloads or remounts
      }
    }

    return () => {
      if (!modelContext.unregisterTool) return;
      for (const name of registered) {
        try {
          modelContext.unregisterTool(name);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  return null;
}
