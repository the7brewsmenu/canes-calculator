// Local production smoke check. This does not submit visitor data or call third-party services.
import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
    });
    await p.addInitScript(() => {
      window.layoutShifts = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.layoutShifts += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.largestPaint = e.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    await p.goto("http://127.0.0.1:3198/");
    await p.locator(".quick button").first().waitFor();
    await p.waitForTimeout(2200);
    console.log(
      await p.evaluate(() => {
        const assets = performance.getEntriesByType("resource");
        return {
          width: innerWidth,
          largestPaintMs: Math.round(window.largestPaint),
          earlyShift: window.layoutShifts,
          firstComboY: Math.round(
            document.querySelector(".quick button").getBoundingClientRect().y,
          ),
          searchY: Math.round(
            document.querySelector(".tools input").getBoundingClientRect().y,
          ),
          resourceKB: Math.round(
            assets.reduce((sum, i) => sum + i.transferSize, 0) / 1024,
          ),
          largest: assets
            .sort((a, b) => b.transferSize - a.transferSize)
            .slice(0, 4)
            .map((i) => [new URL(i.name).pathname, i.transferSize]),
        };
      }),
    );
    await p.close();
  }
} finally {
  await browser.close();
}
