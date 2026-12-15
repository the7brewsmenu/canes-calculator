import { expect, test } from "@playwright/test";
test("Store samples, local prices, missing prices and split totals", async ({
  page,
}) => {
  await page.goto("/raising-canes-menu");
  const bill = page.locator("#estimate");
  const total = bill.locator(".pm-total");
  await page
    .locator("#combos")
    .getByRole("button", { name: "Add Box Combo" })
    .click();
  await page.locator("#sauce").getByRole("button").click();
  await expect(total).toContainText("$12.34");
  await bill.getByLabel("People").selectOption("2");
  await expect(total).toContainText("$6.17");
  await page.getByRole("button", { name: "Chicago" }).click();
  await expect(total).toContainText("$13.14");
  await page.locator("#tailgates").getByLabel("Add 25-Finger Tailgate").click();
  await expect(total).toContainText("Enter a price");
  await bill.getByLabel("25-Finger Tailgate unit price").fill("42.15");
  await expect(total).toContainText("$55.29");
  await bill.getByLabel("25-Finger Tailgate unit price").fill("-1");
  await expect(total).toContainText("Enter a price");
  await page.getByRole("button", { name: "Dallas" }).click();
  await expect(total).toContainText("$54.33");
  await bill.getByLabel("Reset estimate").click();
  await expect(total).toContainText("$0.00");
  for (const width of [320, 390, 650, 768, 1024, 1060, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});
