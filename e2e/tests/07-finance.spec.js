/**
 * Area 7 – Finance / Rent Collection
 * Covers: open-banking payment flow, rent chasing (one-click + bulk), financial reporting.
 */
import { test, expect } from '@playwright/test';

test.describe('Rent Collection Overview', () => {
  test('finance page loads with rent collection section', async ({ page }) => {
    await page.goto('/finance');
    await expect(page.getByRole('heading', { name: /finance|rent collection/i })).toBeVisible();
  });

  test('shows tenants with rent status (paid / overdue)', async ({ page }) => {
    await page.goto('/finance');
    const table = page.getByRole('table').or(page.getByTestId('rent-table'));
    await expect(table).toBeVisible();
    // At least one status badge should be visible
    await expect(page.getByText(/paid|overdue|pending/i).first()).toBeVisible();
  });
});

test.describe('Open Banking Payment Flow', () => {
  test('pay rent button is visible for tenant with outstanding balance', async ({ page }) => {
    await page.goto('/tenant/login');
    await page.getByLabel(/email/i).fill(process.env.TEST_TENANT_EMAIL);
    await page.getByLabel(/password/i).fill(process.env.TEST_TENANT_PASSWORD);
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/tenant/, { timeout: 15_000 });
    await expect(page.getByRole('button', { name: /pay rent|make payment/i })).toBeVisible();
  });

  test('pay rent flow initiates open-banking redirect', async ({ page }) => {
    await page.goto('/tenant/login');
    await page.getByLabel(/email/i).fill(process.env.TEST_TENANT_EMAIL);
    await page.getByLabel(/password/i).fill(process.env.TEST_TENANT_PASSWORD);
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/tenant/, { timeout: 15_000 });

    await page.getByRole('button', { name: /pay rent|make payment/i }).click();
    // Should show a bank selection step or redirect indicator
    await expect(
      page.getByText(/select.*bank|open banking|bank transfer/i)
    ).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('Rent Chasing', () => {
  test('one-click chase sends reminder for a single overdue tenant', async ({ page }) => {
    await page.goto('/finance');
    const overdueRow = page.getByText(/overdue/i).locator('..').first();
    await overdueRow.getByRole('button', { name: /chase|remind/i }).click();
    await expect(page.getByText(/reminder sent|chased/i)).toBeVisible({ timeout: 8_000 });
  });

  test('bulk chase button is present when multiple overdue tenants exist', async ({ page }) => {
    await page.goto('/finance');
    // Select all overdue tenants via checkbox
    await page.getByRole('checkbox', { name: /select all/i }).check();
    await expect(page.getByRole('button', { name: /chase all|bulk remind/i })).toBeVisible();
  });

  test('bulk chase sends reminders and shows success feedback', async ({ page }) => {
    await page.goto('/finance');
    await page.getByRole('checkbox', { name: /select all/i }).check();
    await page.getByRole('button', { name: /chase all|bulk remind/i }).click();
    await expect(page.getByText(/reminders sent|chased/i)).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('Financial Reporting', () => {
  test('income/expense summary renders', async ({ page }) => {
    await page.goto('/finance/reports');
    await expect(page.getByTestId('income-expense-summary').or(
      page.getByRole('heading', { name: /income|expense|report/i })
    )).toBeVisible();
  });

  test('can filter report by date range', async ({ page }) => {
    await page.goto('/finance/reports');
    await page.getByLabel(/from|start date/i).fill('2025-01-01');
    await page.getByLabel(/to|end date/i).fill('2025-12-31');
    await page.getByRole('button', { name: /apply|filter|generate/i }).click();
    await expect(page.getByTestId('report-results').or(
      page.getByText(/total income|total expense/i)
    )).toBeVisible();
  });

  test('report export button is available', async ({ page }) => {
    await page.goto('/finance/reports');
    await expect(page.getByRole('button', { name: /export|download/i })).toBeVisible();
  });
});
