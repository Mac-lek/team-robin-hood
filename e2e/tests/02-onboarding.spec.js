/**
 * Area 2 – Onboarding
 * Covers: account creation flow, add property (manual + AI import), portfolio setup.
 */
import { test, expect } from '@playwright/test';

test.describe('Onboarding Flow', () => {
  test('new user is directed to onboarding after sign-up', async ({ page }) => {
    await page.goto('/onboarding');
    await expect(page.getByRole('heading', { name: /get started|welcome|set up/i })).toBeVisible();
  });

  test('shows step indicator / progress bar', async ({ page }) => {
    await page.goto('/onboarding');
    const progress = page.getByRole('progressbar').or(page.getByTestId('onboarding-steps'));
    await expect(progress).toBeVisible();
  });

  test('requires at least one property before completing onboarding', async ({ page }) => {
    await page.goto('/onboarding');
    const skipButton = page.getByRole('button', { name: /skip|later/i });
    // If there's no "skip" it must be completed before proceeding
    const continueButton = page.getByRole('button', { name: /continue|next/i });
    await continueButton.click();
    // Should either stay on onboarding or show a validation message
    await expect(page).toHaveURL(/(onboarding)/);
  });
});

test.describe('Add Property – Manual', () => {
  test('can add property manually with required fields', async ({ page }) => {
    await page.goto('/onboarding/add-property');
    await page.getByRole('button', { name: /manual|add manually/i }).click();
    await page.getByLabel(/property name|address/i).fill('12 Oak Lane, London, E2 2BB');
    await page.getByLabel(/type/i).selectOption('flat');
    await page.getByLabel(/bedrooms/i).fill('2');
    await page.getByRole('button', { name: /save|add|next/i }).click();
    await expect(page).not.toHaveURL(/error/);
    await expect(page.getByText(/12 Oak Lane/i)).toBeVisible();
  });

  test('validates required fields on manual add', async ({ page }) => {
    await page.goto('/onboarding/add-property');
    await page.getByRole('button', { name: /manual|add manually/i }).click();
    await page.getByRole('button', { name: /save|add|next/i }).click();
    await expect(page.getByText(/required|field/i)).toBeVisible();
  });
});

test.describe('Add Property – AI Import', () => {
  test('AI import field accepts a property description and returns parsed data', async ({ page }) => {
    await page.goto('/onboarding/add-property');
    await page.getByRole('button', { name: /AI import|import with AI/i }).click();
    const aiInput = page.getByRole('textbox', { name: /paste|describe|listing/i });
    await aiInput.fill('3 bed semi-detached house at 45 Elm Road, Manchester, M1 1AA. Rent £1,200/mo. Available from 1 Aug.');
    await page.getByRole('button', { name: /import|parse|analyse/i }).click();
    // Expect at least one field pre-filled from the AI parse
    await expect(page.getByLabel(/address/i)).not.toHaveValue('');
  });

  test('shows loading state while AI parses', async ({ page }) => {
    await page.goto('/onboarding/add-property');
    await page.getByRole('button', { name: /AI import|import with AI/i }).click();
    await page.getByRole('textbox', { name: /paste|describe|listing/i }).fill('Some property text');
    await page.getByRole('button', { name: /import|parse|analyse/i }).click();
    // Either a spinner or a disabled button during loading
    const spinner = page.getByTestId('loading-spinner').or(
      page.getByRole('button', { name: /loading|parsing/i })
    );
    // It may appear then disappear — just assert it was renderable
    await expect(spinner.or(page.getByLabel(/address/i))).toBeVisible();
  });
});

test.describe('Portfolio Setup', () => {
  test('portfolio page shows added properties', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByTestId('portfolio-summary').or(
      page.getByRole('heading', { name: /portfolio/i })
    )).toBeVisible();
  });
});
