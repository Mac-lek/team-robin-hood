export class LeasePage {
  constructor(page) {
    this.page = page;
    this.createLeaseButton = page.getByRole('button', { name: /create lease/i });
    this.leaseList = page.getByTestId('lease-list');
  }

  async goto() {
    await this.page.goto('/leases');
  }

  async createLease({ tenantName, propertyName, startDate, endDate, rent }) {
    await this.createLeaseButton.click();
    const dialog = this.page.getByRole('dialog');
    await dialog.getByLabel(/tenant/i).fill(tenantName);
    await dialog.getByLabel(/property/i).selectOption({ label: propertyName });
    await dialog.getByLabel(/start date/i).fill(startDate);
    await dialog.getByLabel(/end date/i).fill(endDate);
    await dialog.getByLabel(/monthly rent/i).fill(String(rent));
    await dialog.getByRole('button', { name: /create|save/i }).click();
  }

  async sendForSignature(leaseName) {
    const row = this.leaseList.getByText(leaseName).locator('..');
    await row.getByRole('button', { name: /send.*sign/i }).click();
  }
}
