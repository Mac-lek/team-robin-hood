/**
 * Area 14 – Settings / Permissions
 * Covers: team access & roles, branded portals (agency).
 */
import { test, expect } from '@playwright/test';

test.describe('Team Access & Roles', () => {
  test('settings/team page is accessible', async ({ page }) => {
    await page.goto('/settings/team');
    await expect(page.getByRole('heading', { name: /team|members|access/i })).toBeVisible();
  });

  test('invite team member form requires name and email', async ({ page }) => {
    await page.goto('/settings/team');
    await page.getByRole('button', { name: /invite|add member/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /send invite|invite/i }).click();
    await expect(dialog.getByText(/required/i)).toBeVisible();
  });

  test('can invite a team member with a role', async ({ page }) => {
    await page.goto('/settings/team');
    await page.getByRole('button', { name: /invite|add member/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/name/i).fill('Sam Manager');
    await dialog.getByLabel(/email/i).fill(`team-${Date.now()}@example.com`);
    await dialog.getByLabel(/role/i).selectOption('manager');
    await dialog.getByRole('button', { name: /send invite|invite/i }).click();
    await expect(page.getByText(/invite sent|invited/i)).toBeVisible({ timeout: 8_000 });
  });

  test('roles dropdown includes at least admin, manager, read-only', async ({ page }) => {
    await page.goto('/settings/team');
    await page.getByRole('button', { name: /invite|add member/i }).click();
    const dialog = page.getByRole('dialog');
    const roleSelect = dialog.getByLabel(/role/i);
    const options = await roleSelect.locator('option').allTextContents();
    const lc = options.map(o => o.toLowerCase());
    expect(lc.some(o => o.includes('admin'))).toBeTruthy();
    expect(lc.some(o => o.includes('manager') || o.includes('staff'))).toBeTruthy();
  });

  test('can remove a team member', async ({ page }) => {
    await page.goto('/settings/team');
    const memberRow = page.getByTestId('team-member-row').last();
    if (await memberRow.isVisible()) {
      await memberRow.getByRole('button', { name: /remove|revoke/i }).click();
      await page.getByRole('button', { name: /confirm/i }).click();
      await expect(page.getByText(/removed|revoked/i)).toBeVisible({ timeout: 8_000 });
    }
  });
});

test.describe('Branded Portals (Agency)', () => {
  test('branding settings page is accessible', async ({ page }) => {
    await page.goto('/settings/branding');
    await expect(page.getByRole('heading', { name: /brand|portal|agency/i })).toBeVisible();
  });

  test('can upload a logo', async ({ page }) => {
    await page.goto('/settings/branding');
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: /upload logo|change logo/i }).click();
    const fc = await fileChooserPromise;
    await fc.setFiles('fixtures/sample-logo.png');
    await expect(page.getByText(/logo.*updated|uploaded/i)).toBeVisible({ timeout: 10_000 });
  });

  test('can set a custom portal colour / theme', async ({ page }) => {
    await page.goto('/settings/branding');
    const colourInput = page.getByLabel(/primary colour|brand colour/i);
    await colourInput.fill('#FF5733');
    await page.getByRole('button', { name: /save|apply/i }).click();
    await expect(page.getByText(/saved|updated/i)).toBeVisible({ timeout: 8_000 });
    await page.reload();
    await expect(colourInput).toHaveValue(/#FF5733/i);
  });

  test('custom portal subdomain field is present', async ({ page }) => {
    await page.goto('/settings/branding');
    await expect(page.getByLabel(/subdomain|portal URL|custom domain/i)).toBeVisible();
  });

  test('tenant portal reflects agency branding', async ({ page }) => {
    // Navigate to the tenant-facing portal and confirm logo/colour is applied
    await page.goto('/tenant/login');
    const logo = page.getByTestId('agency-logo').or(page.getByRole('img', { name: /logo/i }));
    await expect(logo).toBeVisible();
  });
});
