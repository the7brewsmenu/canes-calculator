import { expect, test } from "@playwright/test";
test("Allergen explanations link back to matching codes", async ({ page }) => {
  await page.goto("/allergen-menu");
  await page.getByRole("button", { name: "Show sesame flags" }).click();
  await expect(
    page
      .locator("#finder")
      .getByRole("button", { name: "Sesame", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator("#finder").getByLabel("Add Texas Toast"),
  ).toBeVisible();
  await expect(
    page.locator("#finder").getByLabel("Add Cane's Sauce"),
  ).toHaveCount(0);
  await expect(page.locator("#combo-allergens")).toContainText("Shared oil");
});
test("Budget examples follow the store and transfer quantities and split", async ({
  page,
}) => {
  await page.goto("/raising-canes-menu");
  await expect(page.locator("#budget-orders")).toContainText("$22.68");
  await page.getByRole("button", { name: "Chicago" }).click();
  await expect(page.locator("#budget-orders")).toContainText("$24.38");
  await page.getByRole("button", { name: "Load order for 2" }).click();
  await expect(page.locator(".pm-total")).toContainText("$12.19 each");
  await expect(page.locator("#estimate")).toContainText("4 items");
  await expect(page.locator("#city-prices tbody tr")).toHaveCount(5);
});
test("Both guides are available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  for (const path of ["/raising-canes-menu", "/allergen-menu"]) {
    await page.goto(path);
    await expect(page.locator(".field-guide h2")).toHaveCount(
      path === "/raising-canes-menu" ? 7 : 4,
    );
    for (const width of [320, 390, 768, 980, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
  }
  await page.close();
});

test("Menu comparisons use sample prices and full pours", async ({ page }) => {
  await page.goto("/raising-canes-menu");
  await expect(page.locator("#protein-value")).toContainText("5.15 g");
  await expect(page.locator("#box-extras")).toContainText("$12.34");
  await page.getByRole("button", { name: "Chicago" }).click();
  await expect(page.locator("#box-extras")).toContainText("$13.14");
  await page
    .locator("#gallon-prices")
    .getByRole("button", { name: "12 oz" })
    .click();
  await expect(page.locator("#gallon-prices")).toContainText("10 full glasses");
  await expect(page.locator("#gallon-prices")).toContainText("$0.70");
  await page.locator("#box-extras a").first().click();
  await expect(page.locator(".totals")).toContainText("1,460");
});
