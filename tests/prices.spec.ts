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

test("Official menu calories, alternate price sources and serving lookup", async ({
  page,
}) => {
  await page.goto("/raising-canes-menu");
  for (const [selector, n] of [
    ["#combos .pm-art", 5],
    ["#extras .pm-row", 6],
    ["#drinks .pm-row", 11],
    ["#tailgates .pm-row", 4],
    ["#servings details a", 117],
  ] as const)
    await expect(page.locator(selector)).toHaveCount(n);
  await expect(page.locator("#extras")).toContainText(
    "US menu: 400 kcal · Guide: 420 kcal",
  );
  await expect(page.locator("#drinks")).toContainText("1,750 kcal");
  await expect(page.locator("#tailgates")).toContainText("19,270 kcal");
  await expect(page.locator("#tailgates")).toContainText("$142.99");
  await page.getByLabel("Add 100-Finger Tailgate").click();
  await expect(page.locator(".pm-total")).toContainText("Enter a price");
  await page.getByLabel("100-Finger Tailgate unit price").fill("145");
  await expect(page.locator(".pm-total")).toContainText("$145.00");
  await page.locator("#servings input").fill("Sprite 22");
  const match = page.locator("#servings details a");
  await expect(match).toHaveCount(1);
  await expect(match).toContainText("260 kcal");
  await match.click();
  await expect(page.locator(".totals")).toContainText("260");
});
