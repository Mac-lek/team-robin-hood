/**
 * Area 1 – Authentication
 * Covers: sign-up, sign-in, password reset, session persistence, logout.
 */
import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage.js';

// These tests manage their own session — don't inherit global auth state.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Sign Up', () => {
  const newEmail = `e2e+${Date.now()}@example.com`;

  test('renders sign-up form with required fields', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i).first()).toBeVisible();
    await expect(page.getByLabel(/confirm password/i)).toBeVisible();
  });

  test('rejects invalid email format', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel(/email/i).fill('not-an-email');
    await page.getByRole('button', { name: /sign up|create/i }).click();
    await expect(page.getByText(/valid email/i)).toBeVisible();
  });

  test('rejects weak password', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel(/email/i).fill(newEmail);
    await page.getByLabel(/^password/i).fill('123');
    await page.getByRole('button', { name: /sign up|create/i }).click();
    await expect(page.getByText(/password.*strong|at least/i)).toBeVisible();
  });

  test('rejects mismatched confirm-password', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel(/email/i).fill(newEmail);
    await page.getByLabel(/^password/i).fill('ValidPass1!');
    await page.getByLabel(/confirm password/i).fill('Different1!');
    await page.getByRole('button', { name: /sign up|create/i }).click();
    await expect(page.getByText(/passwords.*match/i)).toBeVisible();
  });

  test('successful sign-up starts 14-day trial and lands on dashboard', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel(/email/i).fill(newEmail);
    await page.getByLabel(/^password/i).fill('ValidPass1!');
    await page.getByLabel(/confirm password/i).fill('ValidPass1!');
    await page.getByRole('button', { name: /sign up|create/i }).click();
    // Should land on onboarding or dashboard after registration
    await expect(page).toHaveURL(/(onboarding|dashboard)/, { timeout: 15_000 });
    // Trial indicator should be visible
    await expect(page.getByText(/14.?day trial|trial/i)).toBeVisible();
  });
});

test.describe('Sign In', () => {
  test('shows error for unregistered email', async ({ page }) => {
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.signIn('nobody@example.com', 'SomePass1!');
    await expect(auth.errorMessage).toContainText(/invalid|not found|credentials/i);
  });

  test('shows error for wrong password', async ({ page }) => {
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.signIn(process.env.TEST_USER_EMAIL, 'WrongPassword!');
    await expect(auth.errorMessage).toContainText(/invalid|incorrect/i);
  });

  test('successful sign-in redirects to dashboard', async ({ page }) => {
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.signIn(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    await expect(page).toHaveURL(/dashboard/, { timeout: 15_000 });
  });

  test('sign-in form is accessible (labels, roles)', async ({ page }) => {
    await page.goto('/signin');
    await expect(page.getByRole('main')).toBeVisible();
    const emailInput = page.getByLabel(/email/i);
    const passwordInput = page.getByLabel(/password/i);
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });
});

test.describe('Password Reset', () => {
  test('forgot-password link is present on sign-in page', async ({ page }) => {
    await page.goto('/signin');
    await expect(page.getByRole('link', { name: /forgot.?password/i })).toBeVisible();
  });

  test('forgot-password form accepts email and shows confirmation', async ({ page }) => {
    await page.goto('/forgot-password');
    await page.getByLabel(/email/i).fill(process.env.TEST_USER_EMAIL);
    await page.getByRole('button', { name: /send|reset/i }).click();
    await expect(page.getByText(/check your email|sent/i)).toBeVisible();
  });

  test('reset-password page with invalid token shows error', async ({ page }) => {
    await page.goto('/reset-password?token=invalid-token-xyz');
    await expect(page.getByText(/invalid|expired/i)).toBeVisible();
  });
});

test.describe('Session & Logout', () => {
  test('authenticated user stays logged in on page reload', async ({ page, context }) => {
    // Sign in first
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.signIn(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    await expect(page).toHaveURL(/dashboard/, { timeout: 15_000 });

    // Reload and confirm still authenticated
    await page.reload();
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('navigation')).toBeVisible();
  });

  test('logout clears session and redirects to sign-in', async ({ page }) => {
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.signIn(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    await expect(page).toHaveURL(/dashboard/, { timeout: 15_000 });

    await auth.signOut();
    await expect(page).toHaveURL(/signin|login/);

    // Navigating back to dashboard should redirect to sign-in
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/signin|login/);
  });
});
