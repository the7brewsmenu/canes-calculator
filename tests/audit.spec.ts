import { test, expect } from "@playwright/test";
test("Each combo can add a drink of the remaining standard size", async ({
  page,
}) => {
  await page.goto("/?box-combo=1&caniac-combo=1");
  const options = page.locator(".drink-options");
  await expect(options).toContainText("22 fl oz");
  await options
    .getByRole("button", { name: /Sweet Tea/i })
    .first()
    .click();
  await expect(options).toContainText("32 fl oz");
  await options.getByRole("button", { name: /Lemonade/i }).click();
  await expect(options).toHaveCount(0);
  await expect(page.locator(".totals")).toContainText("3,730");
});
test("Missing pages are excluded from indexing and link back to the calculator", async ({
  page,
}) => {
  const res = await page.goto("/missing-menu-page");
  expect(res?.status()).toBe(404);
  await expect(
    page.locator("meta[name=robots][content*=noindex]").first(),
  ).toBeAttached();
  await expect(
    page.getByRole("link", { name: "Meal calculator", exact: true }),
  ).toHaveAttribute("href", "/#calculator");
});
test("Keyboard skip link targets the main content", async ({ page }) => {
  await page.goto("/about-us");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-main")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
