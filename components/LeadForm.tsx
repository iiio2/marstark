"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitLead } from "@/app/[lang]/actions";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { formatMessage } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";
import { contactTimes, leadLimits, propertyTypes, tenantsInPlaceOptions, type LeadSource } from "@/lib/lead-options";
import {
  HONEYPOT_FIELD,
  initialLeadFormState,
  type LeadErrorKey,
  type LeadField,
  type LeadFormValues,
  type LeadTextField,
} from "@/lib/lead-validation";

type Props = {
  lang: Locale;
  source: LeadSource;
  dict: Dictionary["leadForm"];
  privacyHref: string;
  phone: string;
};

/**
 * Lead form for the Home hero (`source="hero"`, short) and the Sell page
 * (`source="sell"`, full). Posts to the `submitLead` Server Action and
 * works without JavaScript. Visual styling follows in the frontend phase.
 */
export default function LeadForm({ lang, source, dict, privacyHref, phone }: Props) {
  const [state, formAction, pending] = useActionState(submitLead, initialLeadFormState);
  const summaryRef = useRef<HTMLDivElement>(null);

  const errors: Partial<Record<LeadField, LeadErrorKey>> = state.status === "invalid" ? state.errors : {};
  const values: LeadFormValues = state.status === "idle" ? {} : state.values;
  const errorFields = Object.keys(errors) as LeadField[];

  // Move focus to the error summary after a failed submit. With JS this
  // effect does it; without JS the server-rendered `autofocus` below does.
  useEffect(() => {
    if (state.status !== "idle") summaryRef.current?.focus();
  }, [state]);

  const id = (field: LeadField) => `${source}-${field}`;
  const describedBy = (field: LeadField, hasHint = false) =>
    [hasHint ? `${id(field)}-hint` : null, errors[field] ? `${id(field)}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;
  const a11y = (field: LeadField, hasHint = false) => ({
    id: id(field),
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describedBy(field, hasHint),
  });
  const label = (field: LeadTextField, required: boolean) => (
    <label htmlFor={id(field)}>
      {dict.fields[field].label}{" "}
      {required ? (
        <span aria-hidden="true">*</span>
      ) : (
        <span>({dict.optional})</span>
      )}
    </label>
  );
  const hint = (field: LeadField, text: string) => <p id={`${id(field)}-hint`}>{text}</p>;
  const error = (field: LeadField) =>
    errors[field] ? (
      <p id={`${id(field)}-error`}>{dict.errors[errors[field]]}</p>
    ) : null;

  const isSell = source === "sell";

  return (
    <form action={formAction} noValidate aria-busy={pending || undefined}>
      <input type="hidden" name="locale" value={lang} />
      <input type="hidden" name="source" value={source} />

      <div
        ref={summaryRef}
        tabIndex={-1}
        role={state.status === "idle" ? undefined : "alert"}
        autoFocus={state.status !== "idle"}
      >
        {state.status === "serverError" && <p>{formatMessage(dict.serverError, { phone })}</p>}
        {errorFields.length > 0 && (
          <>
            <p>{dict.errorSummary}</p>
            <ul>
              {errorFields.map((field) => (
                <li key={field}>
                  <a href={`#${id(field)}`}>
                    {dict.fields[field].label}:{" "}
                    {dict.errors[errors[field]!]}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <p>{dict.requiredHint}</p>

      <div>
        {label("name", true)}
        <input type="text" autoComplete="name" required maxLength={leadLimits.nameMax} defaultValue={values.name} {...a11y("name")} />
        {error("name")}
      </div>

      {isSell ? (
        <>
          <div>
            {label("email", true)}
            <input type="email" autoComplete="email" required maxLength={leadLimits.emailMax} defaultValue={values.email} {...a11y("email")} />
            {error("email")}
          </div>
          <div>
            {label("phone", true)}
            <input type="tel" autoComplete="tel" required maxLength={leadLimits.phoneMax} defaultValue={values.phone} {...a11y("phone")} />
            {error("phone")}
          </div>
        </>
      ) : (
        <div>
          {label("contact", true)}
          {hint("contact", dict.fields.contact.hint)}
          <input type="text" autoComplete="on" required maxLength={leadLimits.emailMax} defaultValue={values.contact} {...a11y("contact", true)} />
          {error("contact")}
        </div>
      )}

      <div>
        {label("postcode", true)}
        {hint("postcode", dict.fields.postcode.hint)}
        <input type="text" autoComplete="postal-code" required maxLength={10} defaultValue={values.postcode} {...a11y("postcode", true)} />
        {error("postcode")}
      </div>

      {isSell && (
        <>
          <div>
            {label("city", true)}
            <input type="text" autoComplete="address-level2" required maxLength={leadLimits.cityMax} defaultValue={values.city} {...a11y("city")} />
            {error("city")}
          </div>

          <div>
            {label("propertyType", true)}
            <select
              // A <select> only applies defaultValue on mount; remount so React's
              // post-action form reset restores the submitted choice.
              key={values.propertyType ?? ""}
              required
              defaultValue={values.propertyType ?? ""}
              {...a11y("propertyType")}
            >
              <option value="" disabled>
                {dict.fields.propertyType.placeholder}
              </option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {dict.options.propertyType[type]}
                </option>
              ))}
            </select>
            {error("propertyType")}
          </div>

          <div>
            {label("units", false)}
            {/* type="text": a number input submits "" for unparseable input, hiding the error. */}
            <input type="text" inputMode="numeric" autoComplete="off" maxLength={4} defaultValue={values.units} {...a11y("units")} />
            {error("units")}
          </div>

          <fieldset aria-describedby={errors.tenantsInPlace ? `${id("tenantsInPlace")}-error` : undefined}>
            <legend>
              {dict.fields.tenantsInPlace.label} <span>({dict.optional})</span>
            </legend>
            {tenantsInPlaceOptions.map((option, index) => (
              <label key={option}>
                <input
                  type="radio"
                  name="tenantsInPlace"
                  value={option}
                  id={index === 0 ? id("tenantsInPlace") : undefined}
                  defaultChecked={values.tenantsInPlace === option}
                />{" "}
                {dict.options.tenantsInPlace[option]}
              </label>
            ))}
            {error("tenantsInPlace")}
          </fieldset>

          <div>
            {label("message", false)}
            {hint("message", dict.fields.message.hint)}
            <textarea rows={4} maxLength={leadLimits.messageMax} defaultValue={values.message} {...a11y("message", true)} />
            {error("message")}
          </div>

          <div>
            {label("contactTime", false)}
            <select key={values.contactTime ?? ""} defaultValue={values.contactTime ?? ""} {...a11y("contactTime")}>
              <option value="">{dict.fields.contactTime.placeholder}</option>
              {contactTimes.map((time) => (
                <option key={time} value={time}>
                  {dict.options.contactTime[time]}
                </option>
              ))}
            </select>
            {error("contactTime")}
          </div>
        </>
      )}

      <div>
        <input type="checkbox" required defaultChecked={values.consent ?? false} {...a11y("consent")} />{" "}
        <label htmlFor={id("consent")}>
          {dict.fields.consent.before}
          <Link href={privacyHref} target="_blank" rel="noopener">
            {dict.fields.consent.link}
            <span className="sr-only"> {dict.fields.consent.newTab}</span>
          </Link>
          {dict.fields.consent.after} <span aria-hidden="true">*</span>
        </label>
        {error("consent")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`${source}-${HONEYPOT_FIELD}`}>{dict.fields.honeypot.label}</label>
        <input type="text" id={`${source}-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <button type="submit" disabled={pending}>
        {pending ? dict.pending : dict.submit}
      </button>
    </form>
  );
}
