import { PROJECT_TYPES } from "@content/types";

/**
 * Written to out/api/project-types.json at build time.
 * public/api/quote.php reads it to validate "projectType" and to show the
 * readable label in the email, so content/types.ts stays the only list.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(PROJECT_TYPES.map((p) => ({ value: p.value, label: p.label })));
}
