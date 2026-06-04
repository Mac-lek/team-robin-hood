/**
 * Area 12 – togetha AI
 * Covers: NL queries (arrears, EPC), AI tenancy import, auto-generate property descriptions.
 */
import { test, expect } from '@playwright/test';

test.describe('Natural Language Queries', () => {
  test('AI assistant widget / chat input is accessible', async ({ page }) => {
    await page.goto('/dashboard');
    const aiInput = page.getByRole('textbox', { name: /ask|query|togetha AI/i }).or(
      page.getByTestId('ai-chat-input')
    );
    await expect(aiInput).toBeVisible();
  });

  test('"summarise arrears" returns a response with financial data', async ({ page }) => {
    await page.goto('/dashboard');
    const aiInput = page.getByTestId('ai-chat-input').or(
      page.getByRole('textbox', { name: /ask|query/i })
    );
    await aiInput.fill('summarise arrears');
    await aiInput.press('Enter');
    const response = page.getByTestId('ai-response').or(
      page.getByRole('article').last()
    );
    await expect(response).toBeVisible({ timeout: 20_000 });
    await expect(response).toContainText(/arrears|overdue|owe/i);
  });

  test('"which EPCs expire soon" returns a list of properties', async ({ page }) => {
    await page.goto('/dashboard');
    const aiInput = page.getByTestId('ai-chat-input').or(
      page.getByRole('textbox', { name: /ask|query/i })
    );
    await aiInput.fill('which EPCs expire soon?');
    await aiInput.press('Enter');
    const response = page.getByTestId('ai-response').or(
      page.getByRole('article').last()
    );
    await expect(response).toBeVisible({ timeout: 20_000 });
    // Response should mention EPC or "no EPCs expiring" — either is valid
    await expect(response).toContainText(/EPC|expir/i);
  });

  test('empty query shows helpful placeholder or error', async ({ page }) => {
    await page.goto('/dashboard');
    const aiInput = page.getByTestId('ai-chat-input').or(
      page.getByRole('textbox', { name: /ask|query/i })
    );
    await aiInput.press('Enter');
    // Should not crash — either stays empty or shows validation message
    await expect(page).not.toHaveURL(/error/);
  });
});

test.describe('AI Tenancy Import', () => {
  test('AI import parses a tenancy description into structured fields', async ({ page }) => {
    await page.goto('/tenants/import');
    const textArea = page.getByRole('textbox', { name: /paste|describe|tenancy/i });
    await textArea.fill(
      'John Smith, DOB 12/03/1990, moving into 15 Rose Street, M2 2DD from 1 Aug 2025. ' +
      'Monthly rent £1,100. References: employer Jane Bloggs, 07700900001.'
    );
    await page.getByRole('button', { name: /import|parse/i }).click();
    // Expect at least name or address to be pre-filled
    await expect(page.getByLabel(/name/i)).toHaveValue(/John Smith/i, { timeout: 15_000 });
  });

  test('AI import shows parsed results for review before saving', async ({ page }) => {
    await page.goto('/tenants/import');
    const textArea = page.getByRole('textbox', { name: /paste|describe|tenancy/i });
    await textArea.fill('Alice Brown, 25 High St, B1 1AA, rent £900/mo from Sept 2025.');
    await page.getByRole('button', { name: /import|parse/i }).click();
    await expect(page.getByTestId('ai-import-review').or(
      page.getByRole('dialog', { name: /review|confirm/i })
    )).toBeVisible({ timeout: 15_000 });
  });
});

test.describe('Auto-Generate Property Description', () => {
  test('generate description button is available on property edit page', async ({ page }) => {
    await page.goto('/properties');
    await page.getByTestId('property-card').first().getByRole('button', { name: /edit/i }).click();
    await expect(page.getByRole('button', { name: /generate.*description|AI.*description/i })).toBeVisible();
  });

  test('generated description is non-empty and populates the textarea', async ({ page }) => {
    await page.goto('/properties');
    await page.getByTestId('property-card').first().getByRole('button', { name: /edit/i }).click();
    await page.getByRole('button', { name: /generate.*description|AI.*description/i }).click();
    const descArea = page.getByLabel(/description/i);
    await expect(descArea).not.toHaveValue('', { timeout: 20_000 });
  });
});
