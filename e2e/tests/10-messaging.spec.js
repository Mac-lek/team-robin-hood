/**
 * Area 10 – Broadcast Messaging
 * Covers: automated reminders (7/3/1 day before rent), individual vs rent-book messaging.
 */
import { test, expect } from '@playwright/test';

test.describe('Automated Reminders', () => {
  test('reminder settings page is accessible', async ({ page }) => {
    await page.goto('/messaging/reminders');
    await expect(page.getByRole('heading', { name: /reminder|notification/i })).toBeVisible();
  });

  test('7-day, 3-day and 1-day toggles are present', async ({ page }) => {
    await page.goto('/messaging/reminders');
    await expect(page.getByLabel(/7.?day/i)).toBeVisible();
    await expect(page.getByLabel(/3.?day/i)).toBeVisible();
    await expect(page.getByLabel(/1.?day/i)).toBeVisible();
  });

  test('can enable 7-day reminder and save', async ({ page }) => {
    await page.goto('/messaging/reminders');
    const toggle = page.getByLabel(/7.?day/i);
    await toggle.check();
    await page.getByRole('button', { name: /save|update/i }).click();
    await expect(page.getByText(/saved|updated/i)).toBeVisible({ timeout: 8_000 });
    // Reload and confirm persisted
    await page.reload();
    await expect(page.getByLabel(/7.?day/i)).toBeChecked();
  });

  test('can customise reminder message text', async ({ page }) => {
    await page.goto('/messaging/reminders');
    const msgArea = page.getByLabel(/message|template/i).first();
    await msgArea.clear();
    await msgArea.fill('Hi {tenant_name}, your rent of {amount} is due in {days} days.');
    await page.getByRole('button', { name: /save/i }).click();
    await expect(page.getByText(/saved|updated/i)).toBeVisible({ timeout: 8_000 });
  });
});

test.describe('Individual Messaging', () => {
  test('can send an individual message to a tenant', async ({ page }) => {
    await page.goto('/tenants');
    const row = page.getByTestId('tenant-row').first();
    await row.getByRole('button', { name: /message|send/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('textbox').fill('Hi, just a quick check-in!');
    await dialog.getByRole('button', { name: /send/i }).click();
    await expect(page.getByText(/sent|message delivered/i)).toBeVisible({ timeout: 8_000 });
  });
});

test.describe('Rent-Book Broadcast', () => {
  test('broadcast page allows selecting all tenants in a property', async ({ page }) => {
    await page.goto('/messaging/broadcast');
    await expect(page.getByRole('heading', { name: /broadcast/i })).toBeVisible();
    await page.getByLabel(/select property|all properties/i).selectOption({ index: 0 });
    await page.getByRole('checkbox', { name: /select all tenants/i }).check();
    const selectedCount = page.getByTestId('selected-count');
    const count = parseInt(await selectedCount.textContent());
    expect(count).toBeGreaterThan(0);
  });

  test('sending broadcast to multiple tenants shows success', async ({ page }) => {
    await page.goto('/messaging/broadcast');
    await page.getByRole('checkbox', { name: /select all/i }).check();
    await page.getByRole('textbox', { name: /message/i }).fill('Reminder: rent is due soon.');
    await page.getByRole('button', { name: /send broadcast/i }).click();
    await expect(page.getByText(/broadcast sent|messages sent/i)).toBeVisible({ timeout: 10_000 });
  });
});
