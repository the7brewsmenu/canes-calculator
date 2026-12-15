import { test, expect } from "@playwright/test";
test("Gluten guide distinguishes claims, wheat, shared oil and unconfirmed foods", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: baseURL,
  });
  await page.goto("/gluten-free-menu");
  const menu = page.getByRole("combobox", { name: "Menu item" });
  const filter = page.getByRole("combobox", { name: "Guide status" });
  const result = page.locator(".gf-result");
  const prompt = page.locator(".gf-note blockquote");
  await expect(menu.locator("option")).toHaveCount(117);
  await expect(result).toContainText("Named gluten-free");
  await filter.selectOption("1");
  await expect(menu.locator("option")).toHaveCount(1);
  await expect(result).toContainText("Crinkle-Cut Fries");
  await page.getByText("Add to questions").click();
  await expect(prompt).toContainText("fryer");
  await filter.selectOption("2");
  await menu.selectOption("box-combo");
  await expect(result).toContainText("Wheat listed");
  await filter.selectOption("3");
  await menu.selectOption("ketchup");
  await expect(result).toContainText("Unconfirmed");
  await filter.selectOption("0");
  await menu.selectOption("milk-1-box");
  await expect(result.locator("dd").last()).toHaveText("Milk");
  await page.getByText("Add to questions").click();
  await expect(prompt).toContainText("ice scoops");
  await page.getByText("Copy questions").click();
  await expect(page.getByRole("status")).toContainText("copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await prompt.textContent(),
  );
  await page.getByLabel("Delete Crinkle-Cut Fries").click();
  await expect(prompt).not.toContainText("fryer");
  await page
    .locator(".gf-picks")
    .getByRole("button", { name: /Texas Toast/ })
    .click();
  await expect(menu).toHaveValue("texas-toast");
  for (const width of [320, 390, 670, 800, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});

test("Published side and drink comparisons load both servings", async ({
  page,
}) => {
  for (const [name, total] of [
    ["unsweet tea", "90"],
    ["sweet tea", "320"],
    ["lemonade", "380"],
  ]) {
    await page.goto("/gluten-free-menu");
    const link = page.getByRole("link", { name: "Slaw + " + name });
    await expect(link.locator("..")).toContainText(total + " kcal");
    await link.click();
    await expect(page.locator(".basket")).toContainText("Coleslaw");
    await expect(page.locator(".totals")).toContainText(total);
  }
});
test("Gluten ordering guide renders without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/gluten-free-menu");
  await expect(page.locator(".gf-reading h2")).toHaveCount(4);
  await expect(page.locator("#gluten-swaps h3")).toHaveCount(4);
  await expect(page.locator("#gluten-contact")).toContainText("shared oil");
  await page.close();
});
