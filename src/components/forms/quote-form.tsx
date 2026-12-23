"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Paperclip, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PROJECT_TYPES, type ProjectType } from "@content/types";
import { trackEvent } from "@/lib/analytics";
import {
  DRAWING_ACCEPT,
  PRODUCT_CATEGORIES,
  quoteSchema,
  validateDrawingFile,
  type QuoteInput,
  type QuoteResult,
} from "@/lib/quote-schema";
import { QUOTE_RESPONSE_TIME, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

async function submitQuote(input: QuoteInput, drawing: File | null): Promise<QuoteResult> {
  if (drawing) {
    const formData = new FormData();
    for (const [k, v] of Object.entries(input)) {
      if (typeof v === "string") formData.append(k, v);
    }
    formData.append("drawing", drawing, drawing.name);
    const res = await fetch("/api/quote.php", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });
    const data = (await res.json()) as QuoteResult;
    if (typeof data?.ok !== "boolean") throw new Error(`Unexpected response (${res.status})`);
    return data;
  }

  const res = await fetch("/api/quote.php", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await res.json()) as QuoteResult;
  if (typeof data?.ok !== "boolean") throw new Error(`Unexpected response (${res.status})`);
  return data;
}

type Props = {
  variant?: "full" | "compact";
  defaultProjectType?: ProjectType;
  defaultProductCategory?: string;
  className?: string;
};

export function QuoteForm({
  variant = "full",
  defaultProjectType,
  defaultProductCategory = "",
  className,
}: Props) {
  const uid = useId();
  const pathname = usePathname();
  const [fileInputKey, setFileInputKey] = useState(0);
  const [drawing, setDrawing] = useState<File | null>(null);
  const [drawingError, setDrawingError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState<{ reference: string; name: string } | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      projectType: defaultProjectType ?? ("" as ProjectType),
      productCategory: defaultProductCategory,
      quantity: "",
      area: "",
      city: "",
      country: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const fileErr = validateDrawingFile(drawing);
    if (fileErr) {
      setDrawingError(fileErr);
      return;
    }
    setDrawingError(null);
    try {
      const res = await submitQuote({ ...values, source: pathname }, drawing);
      if (res.ok) {
        trackEvent("generate_lead", {
          form_name: "quote_request",
          project_type: values.projectType,
          product_category: values.productCategory || "unspecified",
          page_path: pathname,
        });
        setDone({ reference: res.reference, name: values.name });
        setDrawing(null);
        setFileInputKey((k) => k + 1);
        reset();
        return;
      }
      if (res.fieldErrors) {
        for (const [k, msg] of Object.entries(res.fieldErrors)) {
          if (!msg) continue;
          if (k === "drawing") setDrawingError(msg);
          else setError(k as FieldPath<QuoteInput>, { message: msg });
        }
      }
      setServerError(res.error);
    } catch {
      setServerError(`The request could not be sent. Check your connection, or email ${SITE.email}.`);
    }
  });

  if (done) {
    return (
      <div
        role="status"
        className={cn("rounded-lg border border-success/30 bg-white p-6 dark:bg-navy-900", className)}
      >
        <CircleCheck className="size-8 text-success" strokeWidth={1.5} aria-hidden />
        <p className="mt-3 font-display text-2xl font-semibold text-navy dark:text-white">Request sent</p>
        <p className="mt-2 text-[15px] text-graphite dark:text-slate-300">
          Thank you, {done.name.split(" ")[0]}. Our sales team has your request (reference{" "}
          <strong>{done.reference}</strong>) and will reply from {SITE.email}. For anything urgent, call{" "}
          {SITE.phones.map((p, idx) => (
            <span key={p.tel}>
              <a className="font-semibold text-steel underline dark:text-cyan" href={`tel:${p.tel}`}>
                {p.display}
              </a>
              {idx < SITE.phones.length - 1 ? " or " : ""}
            </span>
          ))}
          .
        </p>
        <Button variant="outline" size="sm" className="mt-5" onClick={() => setDone(null)}>
          Send another request
        </Button>
      </div>
    );
  }

  const compact = variant === "compact";
  const field = (name: keyof QuoteInput, label: string, node: React.ReactNode, opts?: { optional?: boolean; wide?: boolean }) => {
    const err = errors[name]?.message;
    return (
      <div className={cn("space-y-1.5", opts?.wide && "sm:col-span-2")}>
        <Label htmlFor={`${uid}-${name}`}>
          {label}
          {opts?.optional ? <span className="font-normal text-muted"> (optional)</span> : null}
        </Label>
        {node}
        {err ? (
          <p id={`${uid}-${name}-err`} className="text-[13px] text-danger">
            {err}
          </p>
        ) : null}
      </div>
    );
  };
  const a11y = (name: keyof QuoteInput) => ({
    id: `${uid}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      aria-label="Quote request"
      toolname="submit_hvac_quote_request"
      tooldescription="Submit an HVAC equipment, cleanroom, ductwork, biogas drying, or AirnoX project quote request to Airsol HVAC Industry."
    >
      {field("name", "Name", <Input autoComplete="name" {...a11y("name")} {...register("name")} />)}
      {field(
        "company",
        "Company",
        <Input autoComplete="organization" {...a11y("company")} {...register("company")} />,
        { optional: true },
      )}
      {field("phone", "Phone", <Input type="tel" autoComplete="tel" {...a11y("phone")} {...register("phone")} />)}
      {field("email", "Email", <Input type="email" autoComplete="email" {...a11y("email")} {...register("email")} />)}
      {field(
        "projectType",
        "Project type",
        <NativeSelect {...a11y("projectType")} {...register("projectType")}>
          <option value="" disabled>
            Choose one
          </option>
          {PROJECT_TYPES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </NativeSelect>,
      )}
      {field(
        "productCategory",
        "Product category",
        <NativeSelect {...a11y("productCategory")} {...register("productCategory")}>
          <option value="">Not specified</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </NativeSelect>,
        { optional: true },
      )}
      {compact
        ? null
        : field(
            "quantity",
            "Quantity",
            <Input placeholder="e.g. 2 units or project lot" {...a11y("quantity")} {...register("quantity")} />,
            { optional: true },
          )}
      {compact
        ? null
        : field("area", "Area (sq ft)", <Input inputMode="decimal" {...a11y("area")} {...register("area")} />, {
            optional: true,
          })}
      {field("city", "City", <Input autoComplete="address-level2" {...a11y("city")} {...register("city")} />, {
        optional: true,
      })}
      {field(
        "country",
        "Country",
        <Input autoComplete="country-name" placeholder="e.g. India, UAE, USA" {...a11y("country")} {...register("country")} />,
        { optional: true },
      )}
      {field(
        "message",
        "Project details",
        <Textarea
          rows={compact ? 3 : 5}
          placeholder="Application, airflow or room sizes if known, delivery schedule, and whether drawings are available"
          {...a11y("message")}
          {...register("message")}
        />,
        { wide: true },
      )}

      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor={`${uid}-drawing`}>
          Drawing or specification <span className="font-normal text-muted">(optional — PDF, DWG, DXF, JPG, PNG, XLSX, max 10 MB)</span>
        </Label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            key={fileInputKey}
            id={`${uid}-drawing`}
            name="drawing"
            type="file"
            accept={DRAWING_ACCEPT}
            aria-invalid={drawingError ? true : undefined}
            aria-describedby={drawingError ? `${uid}-drawing-err` : undefined}
            onChange={(e) => {
              const selected = e.target.files?.[0] ?? null;
              setDrawing(selected);
              setDrawingError(validateDrawingFile(selected));
            }}
            className="block w-full text-sm text-graphite file:mr-3 file:rounded-md file:border file:border-line file:bg-ice file:px-3 file:py-2 file:text-xs file:font-semibold file:text-navy hover:file:border-cyan dark:text-slate-300 dark:file:border-line-dark dark:file:bg-navy-900 dark:file:text-cyan"
          />
          {drawing ? (
            <button
              type="button"
              onClick={() => {
                setDrawing(null);
                setDrawingError(null);
                setFileInputKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-danger dark:text-slate-400"
            >
              <Paperclip className="size-3.5" aria-hidden />
              <span>{drawing.name}</span>
              <X className="size-3.5" aria-hidden />
              <span className="sr-only">Remove attachment</span>
            </button>
          ) : null}
        </div>
        {drawingError ? (
          <p id={`${uid}-drawing-err`} className="text-[13px] text-danger">
            {drawingError}
          </p>
        ) : null}
      </div>

      {/* Honeypot field: visually hidden and skipped by keyboard and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] leading-relaxed text-muted dark:text-slate-400">
          {QUOTE_RESPONSE_TIME ? `${QUOTE_RESPONSE_TIME}. ` : null}
          Drawings can also be emailed to{" "}
          {SITE.emails.map((email, idx) => (
            <span key={email}>
              <a href={`mailto:${email}`} className="font-medium text-steel underline dark:text-cyan">
                {email}
              </a>
              {idx < SITE.emails.length - 1 ? " or " : ""}
            </span>
          ))}
          . By submitting, you consent to us using your details to respond to this enquiry per our{" "}
          <Link href="/privacy-policy" className="font-medium text-steel underline dark:text-cyan">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="sm:min-w-48">
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            "Send quote request"
          )}
        </Button>
      </div>
      {serverError ? (
        <p role="alert" className="rounded-md border border-danger/30 bg-danger/5 p-3 text-sm text-danger sm:col-span-2">
          {serverError}
        </p>
      ) : null}
    </form>
  );
}
