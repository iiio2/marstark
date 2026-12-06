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
import Icon from "./Icon";

type Props = {
  lang: Locale;
  source: LeadSource;
  dict: Dictionary["leadForm"];
  privacyHref: string;
  phone: string;
};

const control =
  "block w-full min-h-12 rounded-md border border-slate bg-white px-3 py-2.5 text-base text-ink transition-colors hover:border-petrol focus-visible:border-petrol aria-[invalid=true]:border-2 aria-[invalid=true]:border-error";

/**
 * Lead form for the Home hero (`source="hero"`, short) and the Sell page
 * (`source="sell"`, full). Posts to the `submitLead` Server Action and
 * works without JavaScript.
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
    <label htmlFor={id(field)} className="font-medium text-ink">
      {dict.fields[field].label}{" "}
      {required ? (
        <span aria-hidden="true" className="text-brick">*</span>
      ) : (
        <span className="font-normal text-slate">({dict.optional})</span>
      )}
    </label>
  );
  const hint = (field: LeadField, text: string) => (
    <p id={`${id(field)}-hint`} className="text-sm text-slate">
      {text}
    </p>
  );
  const error = (field: LeadField) =>
    errors[field] ? (
      <p id={`${id(field)}-error`} className="flex items-start gap-1.5 text-sm font-medium text-error">
        <Icon name="alert" className="mt-0.5 size-4" />
        {dict.errors[errors[field]]}
      </p>
    ) : null;

  const isSell = source === "sell";
  const hasSummary = state.status !== "idle";

  return (
    <form action={formAction} noValidate aria-busy={pending || undefined} className="grid gap-5">
      <input type="hidden" name="locale" value={lang} />
      <input type="hidden" name="source" value={source} />

      <div
        ref={summaryRef}
        tabIndex={-1}
        role={hasSummary ? "alert" : undefined}
        autoFocus={hasSummary}
        className={hasSummary ? "rounded-md border-2 border-error bg-white p-4 text-ink" : undefined}
      >
        {state.status === "serverError" && (
          <p className="flex items-start gap-2 font-medium">
            <Icon name="alert" className="mt-0.5 size-5 text-error" />
            {formatMessage(dict.serverError, { phone })}
          </p>
        )}
        {errorFields.length > 0 && (
          <>
            <p className="flex items-center gap-2 font-semibold">
              <Icon name="alert" className="size-5 text-error" />
              {dict.errorSummary}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-9">
              {errorFields.map((field) => (
                <li key={field}>
                  <a href={`#${id(field)}`} className="text-error underline underline-offset-2 hover:no-underline">
                    {dict.fields[field].label}: {dict.errors[errors[field]!]}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <p className="-mt-2 text-sm text-slate">{dict.requiredHint}</p>

      <div className={isSell ? "grid gap-5 sm:grid-cols-2" : "grid gap-5"}>
        <div className={`grid content-start gap-1.5 ${isSell ? "sm:col-span-2" : ""}`}>
          {label("name", true)}
          <input type="text" autoComplete="name" required maxLength={leadLimits.nameMax} defaultValue={values.name} className={control} {...a11y("name")} />
          {error("name")}
        </div>

        {isSell ? (
          <>
            <div className="grid content-start gap-1.5">
              {label("email", true)}
              <input type="email" autoComplete="email" required maxLength={leadLimits.emailMax} defaultValue={values.email} className={control} {...a11y("email")} />
              {error("email")}
            </div>
            <div className="grid content-start gap-1.5">
              {label("phone", true)}
              <input type="tel" autoComplete="tel" required maxLength={leadLimits.phoneMax} defaultValue={values.phone} className={control} {...a11y("phone")} />
              {error("phone")}
            </div>
          </>
        ) : (
          <div className="grid content-start gap-1.5">
            {label("contact", true)}
            {hint("contact", dict.fields.contact.hint)}
            <input type="text" autoComplete="on" required maxLength={leadLimits.emailMax} defaultValue={values.contact} className={control} {...a11y("contact", true)} />
            {error("contact")}
          </div>
        )}

        <div className="grid content-start gap-1.5">
          {label("postcode", true)}
          {hint("postcode", dict.fields.postcode.hint)}
          <input type="text" autoComplete="postal-code" required maxLength={10} defaultValue={values.postcode} className={control} {...a11y("postcode", true)} />
          {error("postcode")}
        </div>

        {isSell && (
          <>
            {/* The hint under "postcode" pushes its input down; align city's input with it on wide screens. */}
            <div className="grid content-start gap-1.5 sm:grid-rows-[auto_1fr_auto]">
              {label("city", true)}
              <input type="text" autoComplete="address-level2" required maxLength={leadLimits.cityMax} defaultValue={values.city} className={`${control} sm:self-end`} {...a11y("city")} />
              {error("city")}
            </div>

            <div className="grid content-start gap-1.5">
              {label("propertyType", true)}
              <select
                // A <select> only applies defaultValue on mount; remount so React's
                // post-action form reset restores the submitted choice.
                key={values.propertyType ?? ""}
                required
                defaultValue={values.propertyType ?? ""}
                className={control}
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

            <div className="grid content-start gap-1.5">
              {label("units", false)}
              {/* type="text": a number input submits "" for unparseable input, hiding the error. */}
              <input type="text" inputMode="numeric" autoComplete="off" maxLength={4} defaultValue={values.units} className={control} {...a11y("units")} />
              {error("units")}
            </div>

            <fieldset
              aria-describedby={errors.tenantsInPlace ? `${id("tenantsInPlace")}-error` : undefined}
              className="grid gap-2 sm:col-span-2"
            >
              <legend className="mb-1.5 font-medium text-ink">
                {dict.fields.tenantsInPlace.label} <span className="font-normal text-slate">({dict.optional})</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {tenantsInPlaceOptions.map((option, index) => (
                  <label
                    key={option}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-slate bg-white px-3 py-2 hover:border-petrol has-checked:border-2 has-checked:border-petrol has-checked:bg-sand"
                  >
                    <input
                      type="radio"
                      name="tenantsInPlace"
                      value={option}
                      id={index === 0 ? id("tenantsInPlace") : undefined}
                      defaultChecked={values.tenantsInPlace === option}
                      className="size-5 accent-petrol"
                    />
                    {dict.options.tenantsInPlace[option]}
                  </label>
                ))}
              </div>
              {error("tenantsInPlace")}
            </fieldset>

            <div className="grid content-start gap-1.5 sm:col-span-2">
              {label("message", false)}
              {hint("message", dict.fields.message.hint)}
              <textarea rows={4} maxLength={leadLimits.messageMax} defaultValue={values.message} className={control} {...a11y("message", true)} />
              {error("message")}
            </div>

            <div className="grid content-start gap-1.5">
              {label("contactTime", false)}
              <select key={values.contactTime ?? ""} defaultValue={values.contactTime ?? ""} className={control} {...a11y("contactTime")}>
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
      </div>

      <div className="grid gap-1.5">
        <div className="flex items-start gap-3">
          <input type="checkbox" required defaultChecked={values.consent ?? false} className="mt-0.5 size-5 shrink-0 accent-petrol" {...a11y("consent")} />
          <label htmlFor={id("consent")} className="text-sm text-ink">
            {dict.fields.consent.before}
            <Link href={privacyHref} target="_blank" rel="noopener" className="font-medium text-petrol underline underline-offset-2 hover:no-underline">
              {dict.fields.consent.link}
              <span className="sr-only"> {dict.fields.consent.newTab}</span>
            </Link>
            {dict.fields.consent.after} <span aria-hidden="true" className="text-brick">*</span>
          </label>
        </div>
        {error("consent")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`${source}-${HONEYPOT_FIELD}`}>{dict.fields.honeypot.label}</label>
        <input type="text" id={`${source}-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brick px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-brick-600 disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:justify-self-start"
      >
        {pending ? dict.pending : dict.submit}
        {!pending && <Icon name="arrowRight" className="size-5" />}
      </button>
    </form>
  );
}
