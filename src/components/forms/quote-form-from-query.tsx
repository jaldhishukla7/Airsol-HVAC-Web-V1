"use client";

import { useSearchParams } from "next/navigation";
import { PROJECT_TYPES, type ProjectType } from "@content/types";
import { QuoteForm } from "@/components/forms/quote-form";
import { PRODUCT_CATEGORIES } from "@/lib/quote-schema";

/** Pre-selects projectType and productCategory from query params (?type=…, ?product=…). */
export function QuoteFormFromQuery() {
  const params = useSearchParams();
  const type = params.get("type");
  const product = params.get("product");

  const validType = PROJECT_TYPES.some((p) => p.value === type) ? (type as ProjectType) : undefined;
  const validProduct = PRODUCT_CATEGORIES.some((c) => c.value === product) ? product ?? "" : "";

  return (
    <QuoteForm
      key={`${validType ?? "none"}-${validProduct}`}
      defaultProjectType={validType}
      defaultProductCategory={validProduct}
    />
  );
}
