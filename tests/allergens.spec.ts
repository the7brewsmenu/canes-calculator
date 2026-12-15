import { expect, test } from "@playwright/test";

test("Allergen filters include shared oil and keep direct flags separate", async ({
  page,
}) => {
  await page.goto("/allergen-menu");
  const finder = page.locator("#finder");
  const review = page.locator("#review");
  await finder.getByRole("button", { name: "Wheat", exact: true }).click();
  await expect(finder.getByLabel("Add Coleslaw")).toHaveCount(0);
  await finder.getByLabel("Add Crinkle-Cut Fries").click();
  await expect(review).toContainText("Shared frying oil");
  await expect(review.locator("dt")).toHaveCount(0);
  await finder.getByRole("button", { name: "Fish", exact: true }).click();
  await finder.getByLabel("Add Cane's Sauce").click();
  await expect(review.locator("dt")).toHaveText(["Eggs", "Fish", "Soy"]);
  await finder.getByRole("button", { name: "Nuts", exact: true }).click();
  await expect(finder.locator(".al-empty")).toContainText("peanut-free");
  await finder.getByText("Clear filters").click();
  await finder.getByRole("searchbox").fill("dairy");
  await finder.getByLabel("Menu category").selectOption("Drinks");
  await expect(finder.locator("tbody tr")).toHaveCount(1);
  await expect(finder.locator("tbody")).toContainText("Milk 1% Box");
  await review.getByText("Clear my list").click();
  await expect(review.locator("dt")).toHaveCount(0);
  await finder.getByText("Clear filters").click();
  for (const width of [320, 390, 768, 1024, 1360]) {
    await page.setViewportSize({ width, height: 860 });
    if (width <= 390) {
      const model = await page.locator(".al-model .model").boundingBox();
      const actions = await page.locator(".al-actions").boundingBox();
      expect(model!.y).toBeGreaterThanOrEqual(actions!.y + actions!.height);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});
test("Allergen chart is readable without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/allergen-menu");
  await expect(page.locator("tbody tr")).toHaveCount(117);
  await page.locator("#drinks summary").click();
  await expect(page.locator("#drinks tbody tr").first()).toBeVisible();
  await page.close();
});
