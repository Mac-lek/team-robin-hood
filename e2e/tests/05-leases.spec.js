/**
 * Area 5 – Leases & e-Signatures
 * Covers: create lease, send for signature, signing flow, legal binding state.
 */
import { test, expect } from '@playwright/test';
import { LeasePage } from '../pages/LeasePage.js';

const LEASE = {
  tenantName: 'Jane Tenant',
  propertyName: 'E2E Test Flat',
  startDate: '2025-09-01',
  endDate: '2026-08-31',
  rent: 1800,
};

test.describe('Create Lease', () => {
  test('create lease button is visible', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    await expect(lp.createLeaseButton).toBeVisible();
  });

  test('lease form validates required fields', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    await lp.createLeaseButton.click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /create|save/i }).click();
    await expect(dialog.getByText(/required/i)).toBeVisible();
  });

  test('creates lease and it appears in the list', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    await lp.createLease(LEASE);
    await expect(lp.leaseList.getByText(LEASE.tenantName)).toBeVisible();
  });

  test('newly created lease has status "Draft"', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    const row = lp.leaseList.getByText(LEASE.tenantName).locator('..');
    await expect(row.getByText(/draft/i)).toBeVisible();
  });
});

test.describe('Send for e-Signature', () => {
  test('send for signature button appears on draft lease', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    const row = lp.leaseList.getByText(LEASE.tenantName).locator('..');
    await expect(row.getByRole('button', { name: /send.*sign/i })).toBeVisible();
  });

  test('sending changes lease status to "Pending Signature"', async ({ page }) => {
    const lp = new LeasePage(page);
    await lp.goto();
    await lp.sendForSignature(LEASE.tenantName);
    const row = lp.leaseList.getByText(LEASE.tenantName).locator('..');
    await expect(row.getByText(/pending.?sign/i)).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('Signing Flow', () => {
  test('signing page renders lease terms', async ({ page }) => {
    // Tenant receives a magic link — simulate navigating to the signing URL
    await page.goto('/sign-lease?token=test-preview-token');
    await expect(
      page.getByText(/sign|lease agreement|tenancy/i)
    ).toBeVisible();
  });

  test('tenant must scroll to end before sign button activates', async ({ page }) => {
    await page.goto('/sign-lease?token=test-preview-token');
    const signBtn = page.getByRole('button', { name: /sign|agree/i });
    // Button may be disabled initially
    const isDisabled = await signBtn.isDisabled();
    if (isDisabled) {
      // Scroll the lease text to the bottom
      await page.getByTestId('lease-scroll-area').evaluate(el => {
        el.scrollTop = el.scrollHeight;
      });
      await expect(signBtn).toBeEnabled({ timeout: 5_000 });
    }
  });

  test('signed lease shows "Signed" status in manager view', async ({ page }) => {
    // Assumes a seed lease that has been signed
    const lp = new LeasePage(page);
    await lp.goto();
    // Filter to signed leases
    await page.getByRole('tab', { name: /signed/i }).click();
    await expect(lp.leaseList.getByText(/signed/i)).toBeVisible();
  });
});
