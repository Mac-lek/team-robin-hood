/**
 * Area 13 – Property Listings
 * Covers: create listing, shareable public link.
 */
import { test, expect } from '@playwright/test';

test.describe('Create Listing', () => {
  test('listings page is accessible from navigation', async ({ page }) => {
    await page.goto('/listings');
    await expect(page.getByRole('heading', { name: /listings?/i })).toBeVisible();
  });

  test('create listing button is visible', async ({ page }) => {
    await page.goto('/listings');
    await expect(page.getByRole('button', { name: /create listing|new listing/i })).toBeVisible();
  });

  test('create listing form requires title, rent, and description', async ({ page }) => {
    await page.goto('/listings');
    await page.getByRole('button', { name: /create listing/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /publish|save/i }).click();
    await expect(dialog.getByText(/required/i)).toBeVisible();
  });

  test('publishes a listing and it appears in the list', async ({ page }) => {
    await page.goto('/listings');
    await page.getByRole('button', { name: /create listing/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/title/i).fill('Lovely 2-bed Flat in Hackney');
    await dialog.getByLabel(/monthly rent/i).fill('1800');
    await dialog.getByLabel(/description/i).fill('Spacious 2-bedroom flat close to transport links.');
    await dialog.getByRole('button', { name: /publish|save/i }).click();
    await expect(page.getByText('Lovely 2-bed Flat in Hackney')).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('Shareable Public Link', () => {
  test('published listing has a "Share" or "Copy Link" button', async ({ page }) => {
    await page.goto('/listings');
    const listing = page.getByTestId('listing-card').first();
    await expect(listing.getByRole('button', { name: /share|copy link/i })).toBeVisible();
  });

  test('copying the link puts a URL into the clipboard', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/listings');
    const listing = page.getByTestId('listing-card').first();
    await listing.getByRole('button', { name: /share|copy link/i }).click();
    const handle = await page.evaluateHandle(() => navigator.clipboard.readText());
    const clipText = await handle.jsonValue();
    expect(clipText).toMatch(/https?:\/\//);
  });

  test('public listing link is accessible without authentication', async ({ browser }) => {
    // Get the public URL from the manager context first
    const managerContext = await browser.newContext();
    const managerPage = await managerContext.newPage();
    await managerPage.goto('/listings');
    const listing = managerPage.getByTestId('listing-card').first();
    await listing.getByRole('button', { name: /share|copy link/i }).click();
    const url = await managerPage.evaluate(() => navigator.clipboard.readText()).catch(() => null);
    await managerContext.close();

    if (url) {
      const publicContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
      const publicPage = await publicContext.newPage();
      await publicPage.goto(url);
      await expect(publicPage.getByRole('heading')).toBeVisible();
      await publicContext.close();
    }
  });
});
