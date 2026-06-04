export class PropertyPage {
  constructor(page) {
    this.page = page;
    this.addPropertyButton = page.getByRole('button', { name: /add property/i });
    this.propertyList = page.getByTestId('property-list');
    this.propertyCard = (name) => page.getByTestId('property-card').filter({ hasText: name });
  }

  async goto() {
    await this.page.goto('/properties');
  }

  async openAddPropertyModal() {
    await this.addPropertyButton.click();
    await this.page.getByRole('dialog').waitFor();
  }

  async fillPropertyForm({ name, address, type, bedrooms, rent }) {
    const dialog = this.page.getByRole('dialog');
    await dialog.getByLabel(/property name/i).fill(name);
    await dialog.getByLabel(/address/i).fill(address);
    if (type) await dialog.getByLabel(/type/i).selectOption(type);
    if (bedrooms) await dialog.getByLabel(/bedrooms/i).fill(String(bedrooms));
    if (rent) await dialog.getByLabel(/monthly rent/i).fill(String(rent));
  }

  async submitPropertyForm() {
    await this.page.getByRole('dialog').getByRole('button', { name: /save|add|create/i }).click();
  }

  async deleteProperty(name) {
    const card = this.propertyCard(name);
    await card.getByRole('button', { name: /delete|remove/i }).click();
    await this.page.getByRole('button', { name: /confirm/i }).click();
  }
}
