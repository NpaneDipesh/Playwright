import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://qa.veel.dev/', {
      waitUntil: 'domcontentloaded',
    });
  }

  // async goToBusinessLogin() {
  //   const dropdown = this.page.getByTestId('dropdown-trigger');
  //   await expect(dropdown).toBeVisible();
  //   await dropdown.click();

  //   const businessLink = this.page.getByRole('link', { name: 'For Business' });
  //   await expect(businessLink).toBeVisible();
  //   await businessLink.click();
  // }

  async GetStarted() {
    const getStartedLink = this.page.locator("//a[@data-testid='business-signup']");
    await getStartedLink.scrollIntoViewIfNeeded(); 
    await expect(getStartedLink).toBeVisible();
    await getStartedLink.click();
  }

  async explorePlan() {
    const explorePlanLink = this.page.locator("//a[normalize-space()='Explore our plans and sign up']");
    await expect(explorePlanLink).toBeVisible();
    await explorePlanLink.click();
  }

  async selectProPlan() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(5000);
    await expect(this.page).toHaveURL('https://qa.veel.dev/creator-campaigns/plans');
    const proCard = this.page.locator("(//button[@data-testid='button'])[2]");
    await expect(proCard).toBeVisible();
    await proCard.click();
  }

}