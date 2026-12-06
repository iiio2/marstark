import { sql } from "drizzle-orm";
import { check, index, integer, pgEnum, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { locales } from "../lib/i18n/config.ts";
import {
  contactTimes,
  leadLimits,
  leadSources,
  propertyTypes,
  tenantsInPlaceOptions,
} from "../lib/lead-options.ts";

export const localeEnum = pgEnum("locale", locales);
export const leadSourceEnum = pgEnum("lead_source", leadSources);
export const propertyTypeEnum = pgEnum("property_type", propertyTypes);
export const tenantsInPlaceEnum = pgEnum("tenants_in_place", tenantsInPlaceOptions);
export const contactTimeEnum = pgEnum("contact_time", contactTimes);

/**
 * Leads from the hero and sell forms. Stores only what the form asks for:
 * no IP address, no user agent (GDPR data minimisation).
 */
export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    locale: localeEnum("locale").notNull(),
    source: leadSourceEnum("source").notNull(),
    name: varchar("name", { length: leadLimits.nameMax }).notNull(),
    // The hero form asks for phone *or* email, so each may be null (see check below).
    email: varchar("email", { length: leadLimits.emailMax }),
    phone: varchar("phone", { length: leadLimits.phoneMax }),
    postcode: varchar("postcode", { length: 10 }).notNull(),
    city: varchar("city", { length: leadLimits.cityMax }),
    propertyType: propertyTypeEnum("property_type"),
    units: integer("units"),
    tenantsInPlace: tenantsInPlaceEnum("tenants_in_place"),
    message: text("message"),
    contactTime: contactTimeEnum("contact_time"),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    check("leads_email_or_phone", sql`${t.email} is not null or ${t.phone} is not null`),
    check("leads_units_positive", sql`${t.units} is null or ${t.units} > 0`),
    index("leads_created_at_idx").on(t.createdAt.desc()),
  ],
);

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
