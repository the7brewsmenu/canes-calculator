import { expect, test } from "@playwright/test";
import { infoPages, contactEmail, type InfoPage } from "../src/data/siteInfo";
test("Information pages expose matching metadata and section links", async ({
  page,
}) => {
  test.setTimeout(75000);
  for (const key of Object.keys(infoPages) as InfoPage[]) {
    await page.goto("/" + key);
    await expect(page.locator("h1")).toHaveText(infoPages[key].title);
    const links = await page
      .locator(".info-index a")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")));
    expect(links).toEqual(
      await page
        .locator(".info-body article h2")
        .evaluateAll((nodes) => nodes.map((n) => "#" + n.id)),
    );
    await expect(page.locator(".info-links a")).toHaveCount(4);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://canesnutritioncalculator.us/" + key,
    );
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 832 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        key,
      ).toBe(width);
    }
  }
});
test("Contact topics produce editable mail links without sending", async ({
  page,
}) => {
  await page.goto("/contact-us");
  const select = page.locator("#email-topic");
  const address = page.getByRole("link", { name: "Open email draft" });
  for (let i = 0; i < 5; i++) {
    await select.selectOption({ index: i });
    const link = new URL((await address.getAttribute("href"))!);
    expect(link.protocol).toBe("mailto:");
    expect(link.pathname).toBe(contactEmail);
    expect(link.searchParams.get("subject")).toContain(
      await select.locator("option:checked").innerText(),
    );
    expect(link.searchParams.get("body")).toContain(
      await page.locator(".email-draft li").first().innerText(),
    );
  }
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw Error("disabled");
        },
      },
    }),
  );
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toContainText("manually");
});
test("About calculation matches the meal builder", async ({ page }) => {
  await page.goto("/about-us");
  await expect(page.locator(".info-receipt")).toContainText("1,500 kcal");
  await page.getByRole("link", { name: /Open this example/ }).click();
  await expect(page.locator(".totals")).toContainText("1,500");
});
