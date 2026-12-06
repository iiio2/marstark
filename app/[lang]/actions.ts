"use server";

import { redirect } from "next/navigation";
import { defaultLocale, hasLocale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import {
  isHoneypotHit,
  parseLeadSource,
  validateLead,
  type LeadFormState,
} from "@/lib/lead-validation";
import { saveLead } from "@/lib/leads";

/**
 * Lead form Server Action (hero and sell forms). Works with and without JS:
 * on success it redirects to the localized thank-you page; otherwise it
 * returns field errors (as dictionary keys) plus the submitted values.
 */
export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const rawLocale = formData.get("locale");
  const locale = hasLocale(rawLocale) ? rawLocale : defaultLocale;
  const source = parseLeadSource(formData.get("source"));
  const thankYou = href("thankYou", locale);

  // Bots get the same response as people, but nothing is stored.
  if (isHoneypotHit(formData)) redirect(thankYou);

  const result = validateLead(formData, source);
  if (!result.ok) {
    return { status: "invalid", errors: result.errors, values: result.values };
  }

  try {
    await saveLead({ ...result.data, locale, source, consentAt: new Date() });
  } catch (error) {
    // Log the failure without the lead's personal data (Drizzle errors embed query params).
    const cause = error instanceof Error && error.cause instanceof Error ? error.cause : error;
    const code = typeof cause === "object" && cause !== null && "code" in cause ? String(cause.code) : undefined;
    console.error("[submitLead] could not save lead", {
      name: cause instanceof Error ? cause.name : typeof cause,
      code,
    });
    return { status: "serverError", values: result.values };
  }

  redirect(thankYou);
}
