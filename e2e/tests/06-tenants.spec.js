/**
 * Area 6 – Tenants
 * Covers: add/remove tenants, tenant portal (pay rent, raise issues, comms),
 *         tenant self-service without app download.
 */
import { test, expect } from '@playwright/test';

test.describe('Add / Remove Tenants', () => {
  test('can navigate to tenants section', async ({ page }) => {
    await page.goto('/tenants');
    await expect(page.getByRole('heading', { name: /tenants/i })).toBeVisible();
  });

  test('add tenant form requires name, email, and property', async ({ page }) => {
    await page.goto('/tenants');
    await page.getByRole('button', { name: /add tenant/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /save|invite/i }).click();
    await expect(dialog.getByText(/required/i)).toBeVisible();
  });

  test('adds a tenant and shows them in the list', async ({ page }) => {
    await page.goto('/tenants');
    await page.getByRole('button', { name: /add tenant/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/name/i).fill('John E2E');
    await dialog.getByLabel(/email/i).fill(`tenant-${Date.now()}@example.com`);
    await dialog.getByLabel(/property/i).selectOption({ index: 0 });
    await dialog.getByRole('button', { name: /save|invite/i }).click();
    await expect(page.getByText('John E2E')).toBeVisible();
  });

  test('remove tenant requires confirmation', async ({ page }) => {
    await page.goto('/tenants');
    const row = page.getByTestId('tenant-row').first();
    await row.getByRole('button', { name: /remove|delete/i }).click();
    await expect(page.getByText(/are you sure|confirm/i)).toBeVisible();
    // Cancel to avoid destroying test data
    await page.getByRole('button', { name: /cancel/i }).click();
  });
});

test.describe('Tenant Portal – Manager Perspective', () => {
  test('each tenant row has a "View Portal" link', async ({ page }) => {
    await page.goto('/tenants');
    const firstRow = page.getByTestId('tenant-row').first();
    await expect(firstRow.getByRole('link', { name: /portal|view/i })).toBeVisible();
  });
});

test.describe('Tenant Self-Service (no app download)', () => {
  // These tests use the tenant-facing portal URL — accessible by link, no native app required.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('tenant portal login page is accessible', async ({ page }) => {
    await page.goto('/tenant/login');
    await expect(page.getByRole('heading', { name: /tenant portal|sign in/i })).toBeVisible();
  });

  test('authenticated tenant can view rent balance', async ({ page }) => {
    await page.goto('/tenant/login');
    await page.getByLabel(/email/i).fill(process.env.TEST_TENANT_EMAIL);
    await page.getByLabel(/password/i).fill(process.env.TEST_TENANT_PASSWORD);
    await page.getByRole('button', { name: /sign in|login/i }).click();
    await expect(page).toHaveURL(/tenant.*(dashboard|home)/, { timeout: 15_000 });
    await expect(page.getByTestId('rent-balance').or(
      page.getByText(/rent due|balance/i)
    )).toBeVisible();
  });

  test('tenant can raise a maintenance issue', async ({ page }) => {
    await page.goto('/tenant/login');
    await page.getByLabel(/email/i).fill(process.env.TEST_TENANT_EMAIL);
    await page.getByLabel(/password/i).fill(process.env.TEST_TENANT_PASSWORD);
    await page.getByRole('button', { name: /sign in|login/i }).click();
    await expect(page).toHaveURL(/tenant/, { timeout: 15_000 });

    await page.getByRole('link', { name: /maintenance|report issue/i }).click();
    await page.getByRole('button', { name: /new request|report/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/title|issue/i).fill('Leaking tap in kitchen');
    await dialog.getByRole('button', { name: /submit/i }).click();
    await expect(page.getByText(/submitted|request received/i)).toBeVisible();
  });
});
