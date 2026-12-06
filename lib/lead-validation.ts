import {
  contactTimes,
  leadLimits as L,
  leadSources,
  propertyTypes,
  tenantsInPlaceOptions,
  type ContactTime,
  type LeadSource,
  type PropertyType,
  type TenantsInPlace,
} from "./lead-options.ts";

/**
 * Pure validation for the lead form. Runs on the server (authoritative);
 * the client may import it for instant feedback. No server-only imports here.
 */

/**
 * Hidden field that real visitors never fill in. Deliberately meaningless:
 * names like "website" or "url" get filled by browser autofill and password
 * managers, which would silently drop real leads.
 */
export const HONEYPOT_FIELD = "hb_field_x";

export const leadErrorKeys = [
  "required",
  "tooShort",
  "tooLong",
  "invalidEmail",
  "invalidPhone",
  "invalidContact",
  "invalidPostcode",
  "invalidUnits",
  "invalidOption",
  "consentRequired",
] as const;
/** Localized via `leadForm.errors.<key>` in the dictionaries. */
export type LeadErrorKey = (typeof leadErrorKeys)[number];

export type LeadTextField =
  | "name"
  | "email"
  | "phone"
  | "contact"
  | "postcode"
  | "city"
  | "propertyType"
  | "units"
  | "tenantsInPlace"
  | "message"
  | "contactTime";
export type LeadField = LeadTextField | "consent";

/** What the visitor typed, echoed back so nothing is lost on an error. */
export type LeadFormValues = Partial<Record<LeadTextField, string>> & { consent?: boolean };

export type LeadFormState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<LeadField, LeadErrorKey>>; values: LeadFormValues }
  | { status: "serverError"; values: LeadFormValues };

export const initialLeadFormState: LeadFormState = { status: "idle" };

export type ValidLead = {
  name: string;
  email: string | null;
  phone: string | null;
  postcode: string;
  city: string | null;
  propertyType: PropertyType | null;
  units: number | null;
  tenantsInPlace: TenantsInPlace | null;
  message: string | null;
  contactTime: ContactTime | null;
};

export type LeadValidationResult =
  | { ok: true; data: ValidLead; values: LeadFormValues }
  | { ok: false; errors: Partial<Record<LeadField, LeadErrorKey>>; values: LeadFormValues };

type FormLike = Pick<FormData, "get">;

export const textFields: readonly LeadTextField[] = [
  "name",
  "email",
  "phone",
  "contact",
  "postcode",
  "city",
  "propertyType",
  "units",
  "tenantsInPlace",
  "message",
  "contactTime",
];

export const leadFields: readonly LeadField[] = [...textFields, "consent"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^\+?[\d\s().\/-]+$/;
const NL_POSTCODE_RE = /^([1-9]\d{3})\s?([a-z]{2})$/i;
const DE_POSTCODE_RE = /^\d{5}$/;

/**
 * Trimmed string value. Line endings are normalized to "\n": browsers submit
 * textarea line breaks as CRLF, so lengths would otherwise exceed what the
 * textarea's maxLength allowed.
 */
function str(form: FormLike, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "";
}

function oneOf<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value);
}

export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  return email.length <= L.emailMax && EMAIL_RE.test(email) ? email : null;
}

export function normalizePhone(raw: string): string | null {
  const phone = raw.trim().replace(/\s+/g, " ");
  if (phone.length > L.phoneMax || !PHONE_CHARS_RE.test(phone)) return null;
  const digits = phone.replace(/\D/g, "").length;
  return digits >= L.phoneDigitsMin && digits <= L.phoneDigitsMax ? phone : null;
}

/** Accepts Dutch (`1234 AB`) and German (`10115`) postcodes; normalizes Dutch ones. */
export function normalizePostcode(raw: string): string | null {
  const value = raw.trim();
  const nl = NL_POSTCODE_RE.exec(value);
  if (nl) return `${nl[1]} ${nl[2]!.toUpperCase()}`;
  return DE_POSTCODE_RE.test(value) ? value : null;
}

export function isHoneypotHit(form: FormLike): boolean {
  return str(form, HONEYPOT_FIELD) !== "";
}

export function parseLeadSource(value: unknown): LeadSource {
  return typeof value === "string" && oneOf(leadSources, value) ? value : "sell";
}

/**
 * Validates a submission. `hero` is the short form (name, phone-or-email in
 * one `contact` field, postcode, consent); `sell` is the full form.
 */
export function validateLead(form: FormLike, source: LeadSource): LeadValidationResult {
  const values: LeadFormValues = {};
  for (const field of textFields) {
    const value = str(form, field);
    if (value) values[field] = value;
  }
  values.consent = str(form, "consent") !== "";

  const errors: Partial<Record<LeadField, LeadErrorKey>> = {};
  const v = (field: LeadTextField) => values[field] ?? "";

  // Name
  const name = v("name").replace(/\s+/g, " ");
  if (!name) errors.name = "required";
  else if (name.length < L.nameMin) errors.name = "tooShort";
  else if (name.length > L.nameMax) errors.name = "tooLong";

  // Email / phone
  let email: string | null = null;
  let phone: string | null = null;
  if (source === "hero") {
    const contact = v("contact");
    if (!contact) errors.contact = "required";
    else if (contact.includes("@")) {
      email = normalizeEmail(contact);
      if (!email) errors.contact = "invalidEmail";
    } else {
      phone = normalizePhone(contact);
      if (!phone) errors.contact = "invalidContact";
    }
  } else {
    if (!v("email")) errors.email = "required";
    else if (!(email = normalizeEmail(v("email")))) errors.email = "invalidEmail";

    if (!v("phone")) errors.phone = "required";
    else if (!(phone = normalizePhone(v("phone")))) errors.phone = "invalidPhone";
  }

  // Postcode
  const postcode = normalizePostcode(v("postcode"));
  if (!v("postcode")) errors.postcode = "required";
  else if (!postcode) errors.postcode = "invalidPostcode";

  // Sell-only fields
  let city: string | null = null;
  let propertyType: PropertyType | null = null;
  let units: number | null = null;
  let tenantsInPlace: TenantsInPlace | null = null;
  let message: string | null = null;
  let contactTime: ContactTime | null = null;

  if (source === "sell") {
    city = v("city").replace(/\s+/g, " ") || null;
    if (!city) errors.city = "required";
    else if (city.length > L.cityMax) errors.city = "tooLong";

    const type = v("propertyType");
    if (!type) errors.propertyType = "required";
    else if (oneOf(propertyTypes, type)) propertyType = type;
    else errors.propertyType = "invalidOption";

    const unitsRaw = v("units");
    if (unitsRaw) {
      const n = /^\d+$/.test(unitsRaw) ? Number(unitsRaw) : NaN;
      if (Number.isInteger(n) && n >= L.unitsMin && n <= L.unitsMax) units = n;
      else errors.units = "invalidUnits";
    }

    const tenants = v("tenantsInPlace");
    if (tenants) {
      if (oneOf(tenantsInPlaceOptions, tenants)) tenantsInPlace = tenants;
      else errors.tenantsInPlace = "invalidOption";
    }

    message = v("message") || null;
    if (message && message.length > L.messageMax) errors.message = "tooLong";

    const time = v("contactTime");
    if (time) {
      if (oneOf(contactTimes, time)) contactTime = time;
      else errors.contactTime = "invalidOption";
    }
  }

  if (!values.consent) errors.consent = "consentRequired";

  if (Object.keys(errors).length > 0 || !postcode) {
    return { ok: false, errors, values };
  }

  return {
    ok: true,
    values,
    data: { name, email, phone, postcode, city, propertyType, units, tenantsInPlace, message, contactTime },
  };
}
