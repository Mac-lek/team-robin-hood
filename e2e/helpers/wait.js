/**
 * Reusable wait utilities — centralise flakiness fixes in one place.
 */

/** Wait for a toast / alert notification containing text. */
export async function expectToast(page, text) {
  await page.getByRole('alert').filter({ hasText: text }).waitFor({ timeout: 8_000 });
}

/** Wait for a loading spinner to disappear. */
export async function waitForLoadingDone(page) {
  const spinner = page.getByTestId('loading-spinner');
  if (await spinner.isVisible()) {
    await spinner.waitFor({ state: 'hidden', timeout: 15_000 });
  }
}

/** Navigate via sidebar link and confirm page heading. */
export async function navTo(page, linkName, expectedHeading) {
  await page.getByRole('navigation').getByRole('link', { name: linkName }).click();
  await page.getByRole('heading', { name: expectedHeading }).waitFor();
}
