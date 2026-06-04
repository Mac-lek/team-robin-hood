/**
 * Area 8 – Maintenance
 * Covers: submit request (tenant side), assign / track / close ticket (manager side).
 */
import { test, expect } from '@playwright/test';
import { MaintenancePage } from '../pages/MaintenancePage.js';

test.describe('Manager – Maintenance Board', () => {
  test('maintenance page lists open tickets', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    await expect(page.getByRole('heading', { name: /maintenance/i })).toBeVisible();
    await expect(mp.ticketList).toBeVisible();
  });

  test('can filter tickets by status', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    await page.getByRole('button', { name: /open/i }).click();
    const rows = mp.ticketList.getByTestId('ticket-row');
    // All visible rows should be "open" status
    for (const row of await rows.all()) {
      await expect(row.getByText(/closed|resolved/i)).not.toBeVisible();
    }
  });

  test('assign ticket to team member', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    const firstTicket = mp.ticketList.getByTestId('ticket-row').first();
    const title = await firstTicket.getByTestId('ticket-title').textContent();
    await firstTicket.getByRole('button', { name: /assign/i }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/assignee/i).selectOption({ index: 1 });
    await dialog.getByRole('button', { name: /confirm|save/i }).click();
    await expect(page.getByText(/assigned/i)).toBeVisible({ timeout: 8_000 });
  });

  test('close ticket updates status to Resolved', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    const openRow = mp.ticketList.getByTestId('ticket-row').first();
    await openRow.getByRole('button', { name: /close|resolve/i }).click();
    await page.getByRole('button', { name: /confirm/i }).click();
    // After closing, row should show resolved status or disappear from open view
    await expect(openRow.getByText(/resolved|closed/i).or(
      page.getByText(/ticket closed/i)
    )).toBeVisible({ timeout: 8_000 });
  });
});

test.describe('Ticket Detail View', () => {
  test('clicking a ticket opens detail view with full description', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    await mp.ticketList.getByTestId('ticket-row').first().click();
    await expect(page.getByTestId('ticket-detail').or(
      page.getByRole('dialog')
    )).toBeVisible();
  });

  test('manager can add an internal comment to a ticket', async ({ page }) => {
    const mp = new MaintenancePage(page);
    await mp.gotoManager();
    await mp.ticketList.getByTestId('ticket-row').first().click();
    const detail = page.getByTestId('ticket-detail').or(page.getByRole('dialog'));
    await detail.getByLabel(/comment|note/i).fill('Plumber booked for Thursday');
    await detail.getByRole('button', { name: /add comment|save note/i }).click();
    await expect(detail.getByText('Plumber booked for Thursday')).toBeVisible();
  });
});
