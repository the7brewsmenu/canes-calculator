// Run against the local Next production server with a fresh context per page.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
const base = "http://127.0.0.1:3198",
  site = "https://canesnutritioncalculator.us";
const dir = "docs/final-audit-2026-12-15";
mkdirSync(dir, { recursive: true });
const repeat = process.argv[2] === "repeat";
const name = repeat
  ? "repeat"
  : process.argv[2] === "before"
    ? "before"
    : "after";
const paths = [
  ...(await (await fetch(base + "/sitemap.xml")).text()).matchAll(
    /<loc>(.*?)<\/loc>/g,
  ),
].map((x) => new URL(x[1]).pathname);
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const report = [],
  targets = new Map(),
  external = new Set(),
  issues = [];
const issue = (path, msg) => issues.push(path + " " + msg);
try {
  for (const path of repeat
    ? Array(3).fill(["/", "/combo-comparison"]).flat()
    : paths) {
    const stats = [];
    for (const width of [390, 1440]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 900 },
        isMobile: width === 390,
        hasTouch: width === 390,
      });
      p.on("pageerror", (e) => issue(path, e.message.slice(0, 120)));
      p.on("response", (r) => {
        if (r.status() >= 400) issue(path, r.status() + " " + r.url());
      });
      await p.addInitScript(() => {
        window.shift = 0;
        window.paint = 0;
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (!e.hadRecentInput) window.shift += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver(
          (l) => (window.paint = l.getEntries().at(-1).startTime),
        ).observe({ type: "largest-contentful-paint", buffered: true });
      });
      const res = await p.goto(base + path);
      if (res.status() !== 200) issue(path, "HTTP " + res.status());
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(850);
      stats.push(
        await p.evaluate(() => {
          const assets = performance.getEntriesByType("resource");
          return {
            width: innerWidth,
            lcp: Math.round(window.paint),
            shift: +window.shift.toFixed(4),
            kb: Math.round(
              [...performance.getEntriesByType("navigation"), ...assets].reduce(
                (n, i) => n + i.transferSize,
                0,
              ) / 1024,
            ),
            requests: assets.length + 1,
          };
        }),
      );
      if (repeat) {
        await p.close();
        continue;
      }
      if (width === 390) {
        const info = await p.evaluate(() => {
          const all = (s) => [...document.querySelectorAll(s)],
            attr = (s, a = "content") =>
              document.querySelector(s)?.getAttribute(a) || "";
          const ids = all("[id]").map((x) => x.id);
          const a = all("a[href]").filter((a) => a.origin === location.origin);
          return {
            title: document.title,
            description: attr("meta[name=description]"),
            canonical: attr("link[rel=canonical]", "href"),
            og: attr('meta[property="og:url"]'),
            image: attr('meta[property="og:image"]'),
            robots: attr("meta[name=robots]"),
            h1: all("h1").length,
            schemas: all('script[type="application/ld+json"]').map(
              (s) => JSON.parse(s.textContent)["@type"],
            ),
            ids,
            links: [...new Set(a.map((l) => l.pathname + l.hash))],
            external: [...new Set(all('a[href^="https:"]').map((a) => a.href))],
            noAlt: all("img:not([alt])").length,
            emptyLinks: all("a").filter(
              (x) =>
                !(
                  x.textContent.trim() ||
                  x.ariaLabel ||
                  x.querySelector("img[alt]:not([alt=''])")
                ),
            ).length,
          };
        });
        targets.set(path, info.ids);
        if (info.ids.length !== new Set(info.ids).size)
          issue(path, "duplicate id");
        if (
          new URL(info.canonical, base).href !== site + path ||
          info.h1 !== 1 ||
          !info.title ||
          !info.description ||
          /noindex/.test(info.robots) ||
          info.noAlt ||
          info.emptyLinks
        )
          issue(path, "metadata, link or heading");
        if (new URL(info.og, base).href !== site + path || !info.image)
          issue(path, "social metadata");
        info.external.forEach((x) => external.add(x));
        delete info.external;
        delete info.ids;
        report.push({ path, ...info, stats });
      }
      for (const w of width === 390
        ? [390, 320, 375, 430, 768]
        : [1440, 1024, 912, 820]) {
        await p.setViewportSize({ width: w, height: 860 });
        const errors = await p.evaluate(() => {
          const out = [];
          if (document.documentElement.scrollWidth > innerWidth)
            out.push("page width " + document.documentElement.scrollWidth);
          for (const el of document.querySelectorAll(
            "main :is(button,td,th,h1,h2,h3,summary,a)",
          )) {
            if (
              el.clientWidth > 0 &&
              el.scrollWidth > el.clientWidth + 2 &&
              getComputedStyle(el).overflowX !== "auto"
            )
              out.push(el.tagName + " " + el.textContent.trim().slice(0, 28));
          }
          return [...new Set(out)].slice(0, 5);
        });
        if (errors.length) issue(path, w + " " + errors.join(", "));
      }
      await p.close();
    }
    if (repeat) report.push({ path, stats });
  }
} finally {
  await browser.close();
}
for (const row of repeat ? [] : report) {
  row.inbound = report.filter(
    (other) =>
      other.path !== row.path &&
      other.links.some((l) => l.split("#")[0] === row.path),
  ).length;
  if (!row.inbound) issue(row.path, "orphan");
  for (const l of row.links) {
    const [dest, id] = l.split("#");
    if (!targets.has(dest) || (id && !targets.get(dest).includes(id)))
      issue(row.path, "broken " + l);
  }
  for (const field of ["title", "description", "canonical"])
    if (report.filter((x) => x[field] === row[field]).length !== 1)
      issue(row.path, "duplicate " + field);
}
writeFileSync(
  dir + "/" + name + ".json",
  JSON.stringify({ report, issues, external: [...external] }, null, 2) + "\n",
);
console.log(
  name,
  report.length,
  issues.length,
  issues.slice(0, 14),
  report[0].stats,
);
