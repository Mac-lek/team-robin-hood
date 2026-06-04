/**
 * Global setup: sign in once and save browser storage state to fixtures/auth.json.
 * All test projects that depend on "setup" reuse this state, avoiding repeated logins.
 */
import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUTH_FILE = path.join(__dirname, 'auth.json');

setup('authenticate as manager', async ({ page }) => {
  await page.goto('/signin');
  await page.getByLabel(/email/i).fill(process.env.TEST_USER_EMAIL);
  await page.getByLabel(/password/i).fill(process.env.TEST_USER_PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(page).toHaveURL(/dashboard/i, { timeout: 15_000 });
  await page.context().storageState({ path: AUTH_FILE });
});
