/**
 * Area 9 – Document Vault
 * Covers: upload (leases, EPC, gas safety), storage, retrieval, security.
 */
import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SAMPLE_PDF = path.join(__dirname, '../fixtures/sample.pdf');

test.describe('Document Upload', () => {
  test('document vault page loads', async ({ page }) => {
    await page.goto('/documents');
    await expect(page.getByRole('heading', { name: /document|vault/i })).toBeVisible();
  });

  test('upload button is visible', async ({ page }) => {
    await page.goto('/documents');
    await expect(page.getByRole('button', { name: /upload/i })).toBeVisible();
  });

  test('can upload a PDF and it appears in the list', async ({ page }) => {
    await page.goto('/documents');
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: /upload/i }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(SAMPLE_PDF);
    // The document should appear with its filename
    await expect(page.getByText('sample.pdf')).toBeVisible({ timeout: 15_000 });
  });

  test('can categorise uploaded document (EPC, gas safety, lease, other)', async ({ page }) => {
    await page.goto('/documents');
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: /upload/i }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(SAMPLE_PDF);
    const dialog = page.getByRole('dialog');
    if (await dialog.isVisible()) {
      await dialog.getByLabel(/category|type/i).selectOption('epc');
      await dialog.getByRole('button', { name: /save|confirm/i }).click();
    }
    await expect(page.getByText(/epc/i)).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('Document Retrieval', () => {
  test('can search for a document by name', async ({ page }) => {
    await page.goto('/documents');
    const searchInput = page.getByRole('searchbox').or(page.getByPlaceholder(/search/i));
    await searchInput.fill('sample');
    await expect(page.getByText('sample.pdf')).toBeVisible();
  });

  test('download link is available for uploaded document', async ({ page }) => {
    await page.goto('/documents');
    const row = page.getByText('sample.pdf').locator('..');
    await expect(row.getByRole('link', { name: /download/i }).or(
      row.getByRole('button', { name: /download/i })
    )).toBeVisible();
  });

  test('can filter documents by category', async ({ page }) => {
    await page.goto('/documents');
    await page.getByRole('button', { name: /epc/i }).click();
    const rows = page.getByTestId('document-row');
    for (const row of await rows.all()) {
      await expect(row.getByText(/epc/i)).toBeVisible();
    }
  });
});

test.describe('Document Security', () => {
  test('unauthenticated user cannot access document vault', async ({ browser }) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await page.goto('/documents');
    await expect(page).toHaveURL(/signin|login/);
    await context.close();
  });

  test('direct document URL requires authentication', async ({ browser }) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await page.goto('/documents/1');
    await expect(page).toHaveURL(/signin|login|403/);
    await context.close();
  });
});
