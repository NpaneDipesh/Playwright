import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async goToCampaignDashboard() {
    await this.page.goto('https://qa.veel.dev/campaigns/dashboard', {
      waitUntil: 'domcontentloaded',
    });
  }

async opensidenav() {
  const sideNav = this.page.locator("//div[@data-sidebar='sidebar']");
  await expect(sideNav).toBeVisible();
  await sideNav.click();

  const selectcampaign = this.page.locator("//span[normalize-space()='Campaigns']");
  await expect(selectcampaign).toBeVisible();
  await selectcampaign.click();
}
  async createCampaign() {
    // await this.page.waitForTimeout(10000);
    const createCampaignButton = this.page.locator("(//button[@data-testid='float-button-trigger'])[1]");
    // await expect(createCampaignButton).toBeVisible();
    await createCampaignButton.click();

    const campaignButton = this.page
      .getByTestId('float-button-group')
      .getByRole('button', { name: 'Campaign' });
    // await expect(campaignButton).toBeVisible();
    await campaignButton.click();
}}

