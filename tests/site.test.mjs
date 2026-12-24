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

test("experience matches resume, newest first", async () => {
  const text = await getText();
  const order = [".NET Web Application Developer", "PT. Xsis Mitra Utama", "PT. GTech Digital Asia", "Hacktiv8", "Alterra Academy"];
  const at = order.map((s) => text.indexOf(s));
  assert.ok(at.every((i) => i >= 0));
  assert.deepEqual(at, [...at].sort((a, b) => a - b));
  for (const s of [
    ".NET Web Application Developer", "June 2025 - Present",
    ".NET Developer Trainee", "September 2024 - April 2025",
    "Web E-Commerce Operations Intern", "October 2023 - September 2024",
    "August 2022 - December 2022", "August 2021 - January 2022",
  ]) assert.ok(text.includes(s), s);
});

test("education keeps only the degree", async () => {
  const text = await getText();
  assert.ok(text.includes("September 2018 - March 2023"));
  assert.ok(text.includes("GPA 3.47"));
  assert.doesNotMatch(text, /Kominfo|Daarul|Gramedia|Data Entry/);
});

test("intro and about describe the current role", async () => {
  const text = await getText();
  assert.ok(text.includes("I build, maintain, and support enterprise web applications with C#/.NET, React/TypeScript, and PostgreSQL, from new features to root cause analysis in production."));
  assert.ok(text.includes("I'm a .NET full-stack developer at Visionet Data International."));
  assert.doesNotMatch(text, /\d\+ years|full-time position|countless/);
});

test("skills are grouped like the resume", async () => {
  const text = await getText();
  for (const s of ["Backend", "Frontend", "Databases", "DevOps & Observability",
    "Entity Framework Core", "MariaDB", "Kubernetes (Kind)", "ArgoCD", "Grafana"])
    assert.ok(text.includes(s), s);
  assert.doesNotMatch(text, /Strong Skills|Moderate Skills|Side Learn/);
});

// Build with VERCEL_PROJECT_PRODUCTION_URL=portfolio.example
test("link preview is complete", async () => {
  const html = await getHtml();
  assert.match(html, /<title>Fadil Ardiansyah \| \.NET Full-Stack Developer<\/title>/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:description"/);
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  assert.equal(new URL(image).host, "portfolio.example");
  const res = await fetch(BASE + new URL(image).pathname);
  assert.equal(res.headers.get("content-type"), "image/png");
});
