import { test, expect } from "@playwright/test";

test("AdSense publisher record matches the site-wide head and privacy link", async ({
  request,
}) => {
  const publisher = "pub-9766125201390520";
  const ads = await request.get("/ads.txt");
  expect(ads.status()).toBe(200);
  expect(ads.headers()["content-type"]).toContain("text/plain");
  expect((await ads.text()).trim()).toBe(
    "google.com, " + publisher + ", DIRECT, f08c47fec0942fa0",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = Array.from(
    sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  expect(paths.length).toBeGreaterThan(0);
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const head = html.split("</head>")[0];
    const scripts = html.match(/<script\b[^>]*adsbygoogle\.js[^>]*>/gi) ?? [];
    expect(scripts, path).toHaveLength(1);
    expect(head).toContain(scripts[0]);
    expect(scripts[0]).toContain(
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-" +
        publisher,
    );
    expect(scripts[0]).toMatch(/\sasync\b/);
    expect(scripts[0]).toMatch(/crossorigin="anonymous"/i);
    expect(head).toContain(
      'name="google-adsense-account" content="ca-' + publisher + '"',
    );
    expect(html).toContain('href="/privacy-policy#advertising"');
    if (path === "/privacy-policy" || path === "/terms-and-conditions")
      expect(html).toContain('id="advertising"');
  }
});
