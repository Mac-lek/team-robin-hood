/**
 * Area 4 – Property / Inventory Management
 * Covers: add/edit/delete property, check-in/check-out inventory, condition & item tracking.
 */
import { test, expect } from '@playwright/test';
import { PropertyPage } from '../pages/PropertyPage.js';

const TEST_PROPERTY = {
  name: 'E2E Test Flat',
  address: '99 Playwright Road, London, E3 3CC',
  type: 'flat',
  bedrooms: '2',
  rent: '1800',
};

test.describe('Add Property', () => {
  test('opens add-property modal', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    await pp.openAddPropertyModal();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('validates required fields', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    await pp.openAddPropertyModal();
    await pp.submitPropertyForm();
    await expect(page.getByText(/required/i)).toBeVisible();
  });

  test('adds a property and shows it in the list', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    await pp.openAddPropertyModal();
    await pp.fillPropertyForm(TEST_PROPERTY);
    await pp.submitPropertyForm();
    await expect(pp.propertyCard(TEST_PROPERTY.name)).toBeVisible();
  });
});

test.describe('Edit Property', () => {
  test('opens edit modal pre-filled with current values', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    const card = pp.propertyCard(TEST_PROPERTY.name);
    await card.getByRole('button', { name: /edit/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel(/property name/i)).toHaveValue(TEST_PROPERTY.name);
  });

  test('saves edited property name', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    const card = pp.propertyCard(TEST_PROPERTY.name);
    await card.getByRole('button', { name: /edit/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/property name/i).fill('E2E Test Flat – Updated');
    await dialog.getByRole('button', { name: /save|update/i }).click();
    await expect(pp.propertyCard('E2E Test Flat – Updated')).toBeVisible();
  });
});

test.describe('Delete Property', () => {
  test('prompts for confirmation before deleting', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    const card = page.getByTestId('property-card').first();
    await card.getByRole('button', { name: /delete|remove/i }).click();
    await expect(page.getByRole('dialog', { name: /confirm/i }).or(
      page.getByText(/are you sure/i)
    )).toBeVisible();
  });

  test('cancelling delete leaves the property in the list', async ({ page }) => {
    const pp = new PropertyPage(page);
    await pp.goto();
    const count = await page.getByTestId('property-card').count();
    const card = page.getByTestId('property-card').first();
    await card.getByRole('button', { name: /delete|remove/i }).click();
    await page.getByRole('button', { name: /cancel/i }).click();
    await expect(page.getByTestId('property-card')).toHaveCount(count);
  });
});

test.describe('Inventory – Check-in / Check-out', () => {
  test('check-in inventory page loads for a property', async ({ page }) => {
    await page.goto('/properties');
    const card = page.getByTestId('property-card').first();
    await card.getByRole('link', { name: /inventory|check.?in/i }).click();
    await expect(page.getByRole('heading', { name: /inventory/i })).toBeVisible();
  });

  test('can add an inventory item with condition', async ({ page }) => {
    await page.goto('/properties');
    const card = page.getByTestId('property-card').first();
    await card.getByRole('link', { name: /inventory/i }).click();
    await page.getByRole('button', { name: /add item/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/item name/i).fill('Sofa');
    await dialog.getByLabel(/condition/i).selectOption('good');
    await dialog.getByRole('button', { name: /save|add/i }).click();
    await expect(page.getByText('Sofa')).toBeVisible();
  });

  test('check-out updates item condition', async ({ page }) => {
    await page.goto('/properties');
    const card = page.getByTestId('property-card').first();
    await card.getByRole('link', { name: /inventory/i }).click();
    const row = page.getByText('Sofa').locator('..');
    await row.getByRole('button', { name: /edit|update/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/condition/i).selectOption('damaged');
    await dialog.getByRole('button', { name: /save/i }).click();
    await expect(row.getByText(/damaged/i)).toBeVisible();
  });
});
