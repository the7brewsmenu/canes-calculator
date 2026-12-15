import { expect, test } from "@playwright/test";
test("Directory search and topic filters", async ({ page }) => {
  await page.goto("/blog");
  const cards = page.locator(".guide-card");
  await expect(cards).toHaveCount(8);
  await page.getByRole("button", { name: "Ordering" }).click();
  await expect(cards).toHaveCount(3);
  await page.getByRole("searchbox").fill("apple pay");
  await expect(cards).toHaveCount(1);
  await page.getByRole("searchbox").fill("xzxz");
  await expect(cards).toHaveCount(0);
  await page.getByText("Reset filters").click();
  await expect(cards).toHaveCount(8);
});
test("Every guide has article metadata, section links and working tools", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/blog");
  const paths = await page
    .locator(".guide-card")
    .evaluateAll((cards) => cards.map((c) => c.getAttribute("href")!));
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    expect(await page.locator(".reader-nav a").count()).toBeGreaterThan(3);
    await expect(page.locator(".story-side .guide-card")).toHaveCount(2);
    await page.setViewportSize({ width: 320, height: 820 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBe(320);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page
        .locator(".page-body th, .page-body td")
        .evaluateAll((cells) =>
          cells
            .filter((cell) => cell.scrollWidth > cell.clientWidth + 1)
            .map((cell) => cell.textContent),
        ),
      path,
    ).toEqual([]);
    const tool = page.locator(".reader-tool");
    const selects = tool.locator("select");
    const count = await selects.count();
    for (let i = 0; i < count; i++) {
      const s = selects.nth(i);
      await s.selectOption({ index: (await s.locator("option").count()) - 1 });
    }
    if (count === 2) {
      const kcal = (await tool.locator("strong").innerText()).split(" ")[0];
      await tool.getByRole("link").click();
      await expect(page.locator(".totals"), path).toContainText(kcal);
    } else {
      await expect(tool.locator("p")).toContainText(
        path.includes("sundays") ? "Lee Drive" : "Apple Pay",
      );
    }
  }
});
test("Guide examples open the matching meal and fit small screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const [path, selector, kcal] of [
    ["/blog", "#meal-examples a", "580"],
    ["/blog", "#meal-examples article:nth-child(2) a", "1,340"],
    [
      "/raising-canes-sauce-nutrition",
      "#dip-comparison ~ table tbody tr:nth-child(2) a",
      "530",
    ],
    [
      "/raising-canes-drink-calories",
      "#kids-drinks ~ table tbody tr:first-child a",
      "675",
    ],
    [
      "/does-raising-canes-have-macaroni-and-cheese",
      "a[href*='texas-toast=2'][href*='crinkle-cut-fries']",
      "720",
    ],
  ]) {
    await page.goto(path);
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(320);
    await page.locator(selector).first().click();
    await expect(page.locator(".totals")).toContainText(kcal);
  }
});
