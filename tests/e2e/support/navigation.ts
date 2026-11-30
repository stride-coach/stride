import { expect, type Locator, type Page } from "@playwright/test";

export async function clickUntil(
  target: Locator,
  outcome: () => Promise<void>,
) {
  await expect(async () => {
    await target.click();
    await outcome();
  }).toPass({ timeout: 20_000 });
}

export async function clickToUrl(
  page: Page,
  link: Locator,
  url: string | RegExp,
) {
  await expect(async () => {
    if (await link.isVisible()) await link.click({ timeout: 2_000 });
    await expect(page).toHaveURL(url, { timeout: 2_000 });
  }).toPass({ timeout: 20_000 });
}
