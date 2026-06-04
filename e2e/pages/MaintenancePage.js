export class MaintenancePage {
  constructor(page) {
    this.page = page;
    this.ticketList = page.getByTestId('maintenance-ticket-list');
    this.newRequestButton = page.getByRole('button', { name: /new request|report issue/i });
  }

  async gotoManager() {
    await this.page.goto('/maintenance');
  }

  async gotoTenantPortal() {
    await this.page.goto('/tenant/maintenance');
  }

  async submitRequest({ title, description, category, urgency }) {
    await this.newRequestButton.click();
    const dialog = this.page.getByRole('dialog');
    await dialog.getByLabel(/title|summary/i).fill(title);
    await dialog.getByLabel(/description/i).fill(description);
    if (category) await dialog.getByLabel(/category/i).selectOption(category);
    if (urgency) await dialog.getByLabel(/urgency|priority/i).selectOption(urgency);
    await dialog.getByRole('button', { name: /submit/i }).click();
  }

  async assignTicket(ticketTitle, assigneeName) {
    const row = this.ticketList.getByText(ticketTitle).locator('..');
    await row.getByRole('button', { name: /assign/i }).click();
    await this.page.getByLabel(/assignee/i).selectOption({ label: assigneeName });
    await this.page.getByRole('button', { name: /confirm|save/i }).click();
  }

  async closeTicket(ticketTitle) {
    const row = this.ticketList.getByText(ticketTitle).locator('..');
    await row.getByRole('button', { name: /close|resolve/i }).click();
    await this.page.getByRole('button', { name: /confirm/i }).click();
  }
}
