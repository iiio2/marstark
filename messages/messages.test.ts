import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { it } from "node:test";
import { leadErrorKeys, leadFields } from "../lib/lead-validation.ts";
import { contactTimes, propertyTypes, tenantsInPlaceOptions } from "../lib/lead-options.ts";

type Json = { [key: string]: Json } | string;
const load = (lang: string): Json =>
  JSON.parse(readFileSync(new URL(`./${lang}.json`, import.meta.url), "utf8")) as Json;

function keys(value: Json, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

const nl = load("nl");
const en = load("en");

it("nl and en have identical key sets", () => {
  assert.deepEqual(keys(en).sort(), keys(nl).sort());
});

it("no string is empty", () => {
  for (const [lang, dict] of [["nl", nl], ["en", en]] as const) {
    const get = (path: string) => path.split(".").reduce<Json>((o, k) => (o as Record<string, Json>)[k]!, dict);
    for (const key of keys(dict)) assert.notEqual(get(key), "", `${lang}: ${key} is empty`);
  }
});

it("every validation error and form option has copy", () => {
  const all = new Set(keys(nl));
  for (const f of leadFields) assert.ok(all.has(`leadForm.fields.${f}.label`), `missing leadForm.fields.${f}.label`);
  for (const k of leadErrorKeys) assert.ok(all.has(`leadForm.errors.${k}`), `missing leadForm.errors.${k}`);
  for (const k of propertyTypes) assert.ok(all.has(`leadForm.options.propertyType.${k}`));
  for (const k of tenantsInPlaceOptions) assert.ok(all.has(`leadForm.options.tenantsInPlace.${k}`));
  for (const k of contactTimes) assert.ok(all.has(`leadForm.options.contactTime.${k}`));
});
