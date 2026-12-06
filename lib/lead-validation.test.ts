import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import {
  HONEYPOT_FIELD,
  isHoneypotHit,
  normalizePhone,
  normalizePostcode,
  parseLeadSource,
  validateLead,
} from "./lead-validation.ts";

const form = (entries: Record<string, string>) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(entries)) fd.set(k, v);
  return fd;
};

const validSell = {
  name: "  Jan   de Vries ",
  email: "Jan@Example.NL ",
  phone: "+31 (0)20 000 0000",
  postcode: "1234ab",
  city: "Amsterdam",
  propertyType: "apartment_building",
  units: "12",
  tenantsInPlace: "partly",
  message: "Goed onderhouden.",
  contactTime: "morning",
  consent: "on",
};

describe("validateLead (sell)", () => {
  it("accepts and normalizes a complete submission", () => {
    const result = validateLead(form(validSell), "sell");
    assert.ok(result.ok);
    assert.deepEqual(result.data, {
      name: "Jan de Vries",
      email: "jan@example.nl",
      phone: "+31 (0)20 000 0000",
      postcode: "1234 AB",
      city: "Amsterdam",
      propertyType: "apartment_building",
      units: 12,
      tenantsInPlace: "partly",
      message: "Goed onderhouden.",
      contactTime: "morning",
    });
  });

  it("treats optional fields as optional", () => {
    const { units, tenantsInPlace, message, contactTime, ...required } = validSell;
    void [units, tenantsInPlace, message, contactTime];
    const result = validateLead(form(required), "sell");
    assert.ok(result.ok);
    assert.equal(result.data.units, null);
    assert.equal(result.data.message, null);
  });

  it("reports every missing required field with a message key", () => {
    const result = validateLead(form({}), "sell");
    assert.ok(!result.ok);
    assert.deepEqual(result.errors, {
      name: "required",
      email: "required",
      phone: "required",
      postcode: "required",
      city: "required",
      propertyType: "required",
      consent: "consentRequired",
    });
  });

  it("rejects malformed values and keeps what was typed", () => {
    const result = validateLead(
      form({ ...validSell, email: "nope", phone: "12", postcode: "ABC", units: "1.5", propertyType: "castle", contactTime: "midnight", tenantsInPlace: "maybe" }),
      "sell",
    );
    assert.ok(!result.ok);
    assert.deepEqual(result.errors, {
      email: "invalidEmail",
      phone: "invalidPhone",
      postcode: "invalidPostcode",
      units: "invalidUnits",
      propertyType: "invalidOption",
      contactTime: "invalidOption",
      tenantsInPlace: "invalidOption",
    });
    assert.equal(result.values.email, "nope");
    assert.equal(result.values.consent, true);
  });

  it("enforces length limits", () => {
    const result = validateLead(form({ ...validSell, name: "x".repeat(121), message: "y".repeat(2001) }), "sell");
    assert.ok(!result.ok);
    assert.equal(result.errors.name, "tooLong");
    assert.equal(result.errors.message, "tooLong");
  });

  it("requires consent", () => {
    const { consent, ...rest } = validSell;
    void consent;
    const result = validateLead(form(rest), "sell");
    assert.ok(!result.ok);
    assert.deepEqual(result.errors, { consent: "consentRequired" });
    const empty = validateLead(form({ ...rest, consent: "" }), "sell");
    assert.ok(!empty.ok);
    assert.deepEqual(empty.errors, { consent: "consentRequired" });
  });
});

describe("validateLead (line endings)", () => {
  it("counts a CRLF line break as one character, like the textarea does", () => {
    const line = "x".repeat(99);
    const message = Array(20).fill(line).join("\r\n"); // 1980 chars + 19 breaks = 1999 in the browser
    const result = validateLead(form({ ...validSell, message }), "sell");
    assert.ok(result.ok);
    assert.equal(result.data.message, Array(20).fill(line).join("\n"));
  });
});

describe("validateLead (hero)", () => {
  it("accepts an email in the contact field", () => {
    const result = validateLead(form({ name: "An", contact: "AN@x.de", postcode: "10115", consent: "on" }), "hero");
    assert.ok(result.ok);
    assert.equal(result.data.email, "an@x.de");
    assert.equal(result.data.phone, null);
    assert.equal(result.data.postcode, "10115");
  });

  it("accepts a phone number in the contact field", () => {
    const result = validateLead(form({ name: "An", contact: "020 000 0000", postcode: "1234 AB", consent: "on" }), "hero");
    assert.ok(result.ok);
    assert.equal(result.data.phone, "020 000 0000");
    assert.equal(result.data.email, null);
  });

  it("ignores sell-only fields and rejects a bad contact", () => {
    const result = validateLead(form({ name: "An", contact: "hello", postcode: "1234 AB", consent: "on", propertyType: "castle" }), "hero");
    assert.ok(!result.ok);
    assert.deepEqual(result.errors, { contact: "invalidContact" });
  });
});

describe("helpers", () => {
  it("normalizes postcodes", () => {
    assert.equal(normalizePostcode("1234ab"), "1234 AB");
    assert.equal(normalizePostcode(" 1234 Ab "), "1234 AB");
    assert.equal(normalizePostcode("80331"), "80331");
    assert.equal(normalizePostcode("0123 AB"), null);
    assert.equal(normalizePostcode("1234"), null);
  });

  it("validates phone numbers by digit count", () => {
    assert.equal(normalizePhone("+49 30 0000000"), "+49 30 0000000");
    assert.equal(normalizePhone("1234567"), null);
    assert.equal(normalizePhone("1234567890123456"), null);
    assert.equal(normalizePhone("020-000 0000 ext"), null);
  });

  it("uses a honeypot name that autofill will not recognise", () => {
    assert.doesNotMatch(HONEYPOT_FIELD, /web|site|url|name|mail|phone|tel|company|address|city|zip|post/i);
  });

  it("detects the honeypot", () => {
    assert.equal(isHoneypotHit(form({ [HONEYPOT_FIELD]: "http://spam" })), true);
    assert.equal(isHoneypotHit(form({ [HONEYPOT_FIELD]: "  " })), false);
    assert.equal(isHoneypotHit(form({})), false);
  });

  it("defaults unknown sources to sell", () => {
    assert.equal(parseLeadSource("hero"), "hero");
    assert.equal(parseLeadSource("evil"), "sell");
    assert.equal(parseLeadSource(null), "sell");
  });
});
