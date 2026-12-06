/**
 * Allowed values for the lead form's choice fields. Shared by the DB enums
 * (`db/schema.ts`), server validation and the form's <select>/radio options.
 * Labels live in the dictionaries under `leadForm.options.*`.
 */
export const propertyTypes = [
  "single_family",
  "apartment",
  "apartment_building",
  "portfolio",
  "mixed_use",
  "other",
] as const;
export type PropertyType = (typeof propertyTypes)[number];

export const tenantsInPlaceOptions = ["yes", "no", "partly"] as const;
export type TenantsInPlace = (typeof tenantsInPlaceOptions)[number];

export const contactTimes = ["morning", "afternoon", "evening", "anytime"] as const;
export type ContactTime = (typeof contactTimes)[number];

/** Which form a lead came from: the short Home hero form or the full Sell page form. */
export const leadSources = ["hero", "sell"] as const;
export type LeadSource = (typeof leadSources)[number];

export const leadLimits = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  phoneMax: 32,
  phoneDigitsMin: 8,
  phoneDigitsMax: 15,
  cityMax: 100,
  unitsMin: 1,
  unitsMax: 9999,
  messageMax: 2000,
} as const;
