// Runs against a local production server: see BASE.
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = "http://localhost:3100";

const getHtml = async () => (await fetch(BASE)).text();

const getText = async () =>
  (await getHtml())
    .replace(/<script\b[\s\S]*?<\/script>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

test("/projects redirects home", async () => {
  const res = await fetch(`${BASE}/projects`, { redirect: "manual" });
  assert.equal(res.status, 307);
  assert.equal(new URL(res.headers.get("location"), BASE).pathname, "/");
});

test("navigation has no Projects link", async () => {
  assert.doesNotMatch(await getHtml(), /href="[^"]*projects"/);
});
