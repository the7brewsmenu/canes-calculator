import { expect, test } from "@playwright/test";

test("Box options transfer the estimate to the calculator and breakdown", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#customize");
  await section.getByRole("switch", { name: /Swap slaw/ }).click();
  await expect(section.locator(".price-total")).toContainText("1,330");
  await section.getByRole("switch", { name: /Extra sauce/ }).click();
  await section.locator("select").selectOption("1");
  await expect(section.locator(".price-total")).toContainText("1,750");
  await section.locator(".tool-link").click();
  await expect(page.locator("aside").last()).toContainText("1,750");
  await expect(page.locator(".wheel")).toContainText("1,750");
  await page.reload();
  await expect(page.locator(".wheel")).toContainText("1,750");
});
test("Calorie limits, combo sodium and protein controls", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#popular a[aria-label]")).toHaveCount(8);
  await page.locator("#combos").getByText("Sodium", { exact: true }).click();
  await expect(page.locator("#combos")).toContainText("3,480");
  for (const [i, limit] of [500, 700, 1000, 1500].entries()) {
    await page.locator("#budget .segments button").nth(i).click();
    const rows = await page.locator(".finder-row b").allTextContents();
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows)
      expect(parseInt(row.replace(",", ""))).toBeLessThan(limit);
  }
  await page
    .locator("#protein")
    .getByText("Total protein", { exact: true })
    .click();
  await expect(page.locator("#protein")).toContainText("Most total protein");
});
test("Sauce servings, drink size, meal and FAQs", async ({ page }) => {
  await page.goto("/?box-combo=1&sweet-tea-regular=1");
  await expect(page.locator(".wheel")).toContainText("1,500");
  await page.getByLabel("One more sauce cup").click();
  await expect(page.locator("#sauce")).toContainText("380");
  await expect(page.locator("#sauce")).toContainText("1,140");
  const drinks = page.locator("#drinks");
  await drinks.getByText("32 oz", { exact: true }).click();
  await drinks.getByRole("button", { name: /^Lemonade/ }).click();
  await expect(drinks).toContainText("1,690");
  await drinks.getByText("Sugar", { exact: true }).click();
  await expect(page.locator("#faq details")).toHaveCount(12);
  await page.locator("#faq summary").first().click();
  await expect(page.locator("#faq details[open]")).toHaveCount(1);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});
