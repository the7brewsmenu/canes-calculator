import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { nutritionItems } from "../src/data/menu";

test("August guide corrections and unique item IDs", () => {
  expect(new Set(nutritionItems.map((item) => item.id)).size).toBe(117);
  const rows = readFileSync(
    "docs/audit-2026-12-15/nutrition-differences.csv",
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1);
  expect(rows).toHaveLength(95);
  for (const row of rows) {
    const [, name, key, , value] = row.match(
      /^"?(.+?)"?,(\w+),([^,]+),([^,]+)$/,
    )!;
    const item = nutritionItems.find((entry) => entry.name === name);
    expect(String(item?.[key as keyof typeof item]), row).toBe(value);
  }
});

test("meal totals persist and edits replace the selected quantity", async ({
  page,
}) => {
  await page.goto("/?box-combo=1&sweet-tea-regular=1");
  const totals = page.locator("aside").last();
  await expect(totals).toContainText("1,500");
  await expect(totals).toContainText("60g");
  await page.reload();
  await expect(totals).toContainText("1,500");
  await page.locator(".basket .edit").filter({ hasText: "Box Combo" }).click();
  await page.getByLabel("Increase serving quantity").click();
  await expect(
    page.getByLabel("Serving quantity", { exact: true }),
  ).toHaveValue("2");
  await page.getByText("Set meal quantity").click();
  await expect(totals).toContainText("2,770");
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page).toHaveURL("/");
});

test("quick additions keep the URL, hash and meal synchronized", async ({
  page,
}) => {
  await page.goto("/?ref=guide#calculator");
  const add = page.getByLabel("Add Chicken Finger", { exact: true }).first();
  await add.dblclick();
  await expect(page.locator("aside").last()).toContainText("260");
  await expect(page).toHaveURL("/?ref=guide&chicken-finger=2#calculator");
  await page.getByLabel("Remove Chicken Finger").click();
  await expect(page).toHaveURL("/?ref=guide&chicken-finger=1#calculator");
});

test("invalid and duplicate quantities are ignored, including on reload", async ({
  page,
}) => {
  await page.goto(
    "/?chicken-finger=-1&box-combo=13&coleslaw=1.5&texas-toast=2x&canes-sauce=1&canes-sauce=2&lemonade-regular=0&crinkle-cut-fries=12",
  );
  await expect(page.locator("aside").last()).toContainText("5,040");
  await page.reload();
  await expect(page.locator("aside").last()).toContainText("5,040");
});

test("allergen search, shared fryer warning and reset", async ({ page }) => {
  await page.goto("/");
  const input = page.getByPlaceholder("Food or allergen");
  await input.fill("WHEAT");
  await expect(
    page.getByLabel("Add Chicken Finger", { exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("Add Crinkle-Cut Fries")).toBeVisible();
  await expect(page.getByLabel("Add Coleslaw")).toHaveCount(0);
  await input.fill("sesame");
  await expect(page.getByLabel("Add Texas Toast")).toBeVisible();
  await expect(page.getByLabel("Add Cane's Sauce")).toHaveCount(0);
  await input.fill("fish");
  await expect(page.getByLabel("Add Cane's Sauce")).toBeVisible();
  await input.fill("xyzzy");
  await page.getByText("Reset search").click();
  await expect(input).toHaveValue("");
  await expect(page.locator(".add")).toHaveCount(8);
  await page.getByText("Show more items", { exact: false }).click();
  await expect(page.locator(".add")).toHaveCount(20);
  await expect(page.locator("#table tbody tr")).toHaveCount(117);
});

test("public routes, source notes and mobile layout", async ({ page }) => {
  test.setTimeout(90000);
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const paths = new Map<string, string[]>();
  const destinations = new Set<string>();
  const titles = new Set<string>();
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname;
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    titles.add(await page.title());
    const { ids, links } = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll("[id]"), (el) => "#" + el.id),
      links: Array.from(document.links)
        .filter((a) => a.origin === location.origin)
        .map((a) => a.pathname + a.hash),
    }));
    paths.set(path, ids);
    links.forEach((link) => destinations.add(link));
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[rel=canonical]")).toHaveJSProperty(
      "href",
      url,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    const schemas = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) =>
        nodes.map((n) => JSON.parse(n.textContent || "{}")["@type"]),
      );
    expect(schemas, path).toContain(
      path === "/" ? "WebApplication" : "BreadcrumbList",
    );
    await expect(page.locator("body")).not.toContainText(
      /placeholder|your content should|you shared|for SEO wording|before publishing|for your page/i,
    );
    if (
      [
        "/gluten-free-menu",
        "/allergen-menu",
        "/calories-in-raising-canes-chicken-fingers",
        "/",
      ].includes(path)
    ) {
      await expect(
        page.getByText(/August 2026 nutrition and allergen guide/).first(),
      ).toBeVisible();
    }
    if (path === "/allergen-menu") {
      await expect(page.locator("tbody tr")).toHaveCount(117);
      await expect(page.locator("body")).toContainText("Shared frying oil");
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
      path,
    ).toBe(0);
  }
  expect(titles.size).toBe(paths.size);
  for (const target of destinations) {
    const [path, id] = target.split("#");
    expect(paths.has(path), target).toBe(true);
    if (id) expect(paths.get(path), target).toContain("#" + id);
  }
});

test("legacy PDF bookmarks resolve to official sources", async ({
  request,
}) => {
  for (const path of [
    "/Raising%20Cane%27s%20Nutrition%20Facts.pdf",
    "/Raising%20Cane's%20Allergen%20Menu.pdf",
    "/raising-canes-menu-pdf.pdf",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(307);
    expect(response.headers().location).toBe(
      "https://www.raisingcanes.com/" +
        (path.startsWith("/raising-") ? "menu/" : "allergens/"),
    );
  }
});

test("swap, compare, restore and share", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (url: string) => {
          sessionStorage.setItem("copied", url);
        },
      },
    }),
  );
  await page.goto("/?ref=test");
  await page.getByRole("button", { name: "Quick add Box Combo" }).click();
  const total = page.locator(".totals");
  await expect(total).toContainText("1,270");
  await page.getByRole("button", { name: "Compare", exact: true }).click();
  await page.getByText("Slaw → toast", { exact: false }).click();
  await expect(total).toContainText("1,330");
  await expect(page.locator(".difference tbody tr").first()).toContainText(
    "+60",
  );
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByText("Copied", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toMatch(
    /\/\?box-combo-toast=1#calculator$/,
  );
  await page.getByText("Restore original meal").click();
  await expect(total).toContainText("1,270");
  await page.getByText("See all drinks").click();
  await page.getByLabel("Add Sweet Tea - Regular", { exact: true }).click();
  await expect(total).toContainText("1,500");
});

test("table is present without JavaScript", async ({ browser, baseURL }) => {
  const p = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await p.goto("/#table");
  await expect(p.locator("#table tbody tr")).toHaveCount(117);
  await expect(p.locator("#table tbody tr").first()).toContainText(
    "Chicken Finger",
  );
  await p.close();
});

test("mobile, tablet and desktop controls", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.locator(".quick").first()).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".tools input").first()).toBeInViewport({
      ratio: 1,
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
      String(width),
    ).toBe(0);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".menu-toggle").click();
  await expect(page.locator("#navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#navigation")).toBeHidden();
  await page.locator(".inspect").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("3D viewer waits for interaction and supports stepped motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const model = page.locator(".model canvas");
  await expect(model).toHaveCSS("opacity", "0");
  await page.getByRole("button", { name: "Rotate 3D" }).click();
  await expect(model).toHaveCSS("opacity", "1", { timeout: 15000 });
  await expect(model).toHaveAttribute("width", "900");
});

test("size-specific drink suggestions and ordinary toast details", async ({
  page,
}) => {
  await page.goto("/?caniac-combo=1");
  await expect(page.locator(".drink-options")).toContainText("32 fl oz");
  await page
    .locator(".drink-options button")
    .filter({ hasText: "Lemonade" })
    .click();
  await expect(page.locator(".totals")).toContainText("2,230");
  await expect(page).toHaveURL("/?caniac-combo=1&lemonade-large=1");
  await page.locator(".inspect").filter({ hasText: "Texas Toast" }).click();
  await expect(page.getByRole("dialog")).not.toContainText("Estimated swap");
  await expect(page.getByRole("dialog")).toContainText("Sesame");
});

test("calculator, guide and pricing links agree on selected meals", async ({
  page,
}) => {
  await page.goto("/combo-comparison");
  await page
    .getByRole("link", { name: "Load the extra-toast estimate" })
    .click();
  await expect(page.locator(".totals")).toContainText("1,330");
  await page.goto("/raising-canes-menu");
  await page.getByRole("link", { name: "Build from 1,270 kcal" }).click();
  await expect(page.locator(".totals")).toContainText("1,270");
  await page.locator(".menu-toggle").click();
  await page
    .getByRole("link", { name: "Nutrition facts", exact: true })
    .first()
    .click();
  await expect(page.locator("#table")).toBeInViewport();
  await expect(page.locator(".totals")).toContainText("1,270");
});

test("server markup reserves space for the builder and includes the nutrition table", async ({
  request,
}) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain('aria-label="Quick add Box Combo"');
  expect(html).toContain('id="table"');
});
