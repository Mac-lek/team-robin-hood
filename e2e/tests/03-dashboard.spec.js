/**
 * Area 3 – Dashboard
 * Covers: KPI cards, Revenue Overview chart, data accuracy vs backend.
 */
import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage.js';

test.describe('KPI Cards', () => {
  test('all four KPI cards are visible', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await expect(dashboard.kpiTotalProperties).toBeVisible();
    await expect(dashboard.kpiActiveTenants).toBeVisible();
    await expect(dashboard.kpiRentCollected).toBeVisible();
    await expect(dashboard.kpiOpenRequests).toBeVisible();
  });

  test('KPI values are numeric (not empty or NaN)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    const values = await dashboard.getKpiValues();
    for (const [key, raw] of Object.entries(values)) {
      const numeric = parseFloat(raw.replace(/[^0-9.]/g, ''));
      expect(numeric, `${key} should be a valid number`).not.toBeNaN();
    }
  });

  test('KPI values match API response', async ({ page, request }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    // Fetch expected values from the API
    const res = await request.get(`${process.env.API_BASE_URL}/api/dashboard/summary`);
    expect(res.ok()).toBeTruthy();
    const data = await res.json();

    const uiProps = (await dashboard.kpiTotalProperties.textContent()).replace(/\D/g, '');
    expect(uiProps).toBe(String(data.totalProperties));
  });
});

test.describe('Revenue Overview Chart', () => {
  test('chart container renders', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await expect(dashboard.revenueChart).toBeVisible();
  });

  test('chart has visible bars or lines (SVG elements present)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    // Charts rendered by recharts/chart.js emit SVG — confirm at least one path/rect exists
    const svgEl = dashboard.revenueChart.locator('svg');
    await expect(svgEl).toBeVisible();
    const dataElements = dashboard.revenueChart.locator('svg path, svg rect');
    expect(await dataElements.count()).toBeGreaterThan(0);
  });

  test('chart period toggle changes displayed data', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    const before = await page.getByTestId('revenue-overview-chart').innerHTML();
    await page.getByRole('button', { name: /6 months|year|quarter/i }).last().click();
    const after = await page.getByTestId('revenue-overview-chart').innerHTML();
    // Content should change when period changes (HTML differs)
    expect(before).not.toBe(after);
  });
});

test.describe('Dashboard layout', () => {
  test('page heading is visible', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { name: /dashboard|overview/i })).toBeVisible();
  });

  test('side navigation is visible', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('navigation')).toBeVisible();
  });
});
