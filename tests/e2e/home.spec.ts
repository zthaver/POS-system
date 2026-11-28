import { expect, test } from "@playwright/test";

test("starter page renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Hello world!")).toBeVisible();
});