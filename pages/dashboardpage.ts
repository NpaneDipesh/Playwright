import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async goToCampaignDashboard() {
    await this.page.waitForURL('**/campaigns/dashboard**', { timeout: 30000 });
    await this.page.goto('https://qa.veel.dev/campaigns/all', { waitUntil: 'domcontentloaded', timeout: 30000 });
  }
  async createCampaign() {
    const triggerBtn = this.page.locator("//button[@data-testid='float-button-trigger']").first();
    await triggerBtn.click();
    console.log('Clicked float-button trigger');
    
    await this.page.waitForTimeout(500);
  
    // Wait for the "Campaign" button to become visible (remove hidden class)
    const campaignBtn = this.page.locator("//button[@data-testid='float-button'][1]").filter({ hasText: 'Campaign' });
    await expect(campaignBtn).toBeVisible({ timeout: 10000 });
    console.log('Campaign button is now visible');
    
    await campaignBtn.click();
    console.log('Clicked Campaign button');
  }
}