import { test } from "node:test";
import assert from "node:assert/strict";
import {
  trips,
  matchTrips,
  departureLabel,
  contactLink,
} from "../app/adventures.js";

test("the full collection is discoverable and filters intersect", () => {
  assert.equal(matchTrips("All", "", "").length, 8);
  assert.deepEqual(
    matchTrips("Weekend", "short", "1").map((t) => t.id),
    ["sirsi", "kannur"],
  );
  assert.deepEqual(
    matchTrips("Sea", "week", "1").map((t) => t.id),
    ["phuket", "andaman", "seychelles"],
  );
  assert.deepEqual(
    matchTrips("Land", "long", "2").map((t) => t.id),
    ["annapurna"],
  );
  assert.deepEqual(matchTrips("Sea", "short", ""), []);
});

test("enquiry links carry the destination, selected dates and special sailing", () => {
  const trip = trips.find((t) => t.id === "phuket");
  const url = new URL(contactLink(trip, "2026-12-29"));
  assert.equal(
    url.origin + url.pathname,
    "https://mountainmeetssea.com/contact",
  );
  assert.equal(url.searchParams.get("trip"), trip.path);
  assert.equal(url.searchParams.get("variant"), "New Year");
  assert.match(url.searchParams.get("date"), /29 Dec 2026.*1 Jan 2027/);
  assert.match(departureLabel(trip, "2027-03-07"), /Women only/);
  assert.equal(new URL(contactLink(trip, "")).searchParams.has("date"), false);
});
