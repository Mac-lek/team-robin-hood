export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.kpiTotalProperties = page.getByTestId('kpi-total-properties');
    this.kpiActiveTenants = page.getByTestId('kpi-active-tenants');
    this.kpiRentCollected = page.getByTestId('kpi-rent-collected');
    this.kpiOpenRequests = page.getByTestId('kpi-open-requests');
    this.revenueChart = page.getByTestId('revenue-overview-chart');
  }

  async goto() {
    await this.page.goto('/dashboard');
  }

  async getKpiValues() {
    return {
      totalProperties: await this.kpiTotalProperties.textContent(),
      activeTenants: await this.kpiActiveTenants.textContent(),
      rentCollected: await this.kpiRentCollected.textContent(),
      openRequests: await this.kpiOpenRequests.textContent(),
    };
  }
}
