import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { NAV_BACK, NAV_FORWARD, navDirection } from "./page-transitions.ts";

describe("navDirection", () => {
  it("goes forward to a page further right in the header", () => {
    assert.deepEqual(navDirection("home", "howItWorks"), [NAV_FORWARD]);
    assert.deepEqual(navDirection("whatWeBuy", "faq"), [NAV_FORWARD]);
    assert.deepEqual(navDirection("about", "sell"), [NAV_FORWARD]);
  });

  it("goes back to a page further left", () => {
    assert.deepEqual(navDirection("faq", "howItWorks"), [NAV_BACK]);
    assert.deepEqual(navDirection("sell", "home"), [NAV_BACK]);
  });

  it("falls back to the default animation outside the header order", () => {
    assert.equal(navDirection("privacy", "about"), undefined);
    assert.equal(navDirection(undefined, "about"), undefined);
    assert.equal(navDirection("about", "about"), undefined);
  });
});
