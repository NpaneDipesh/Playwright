import { Page, expect } from '@playwright/test';

export class StripePaymentPage {
  constructor(private page: Page) {}

  // EMAIL (keep as-is)
  // async fillEmail(email: string) {
  //   const emailInput = this.page
  //     .frameLocator("iframe[title='Secure email input frame']")
  //     .locator('input[type="email"]');

  //   await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  //   await emailInput.fill(email);
  // }

  // CARD NUMBER
  async fillCardNumber(cardNumber: string) {
    const cardInput = this.page
      .frameLocator("iframe[title*='card number']")
      .locator('input');

    await cardInput.waitFor({ state: 'visible', timeout: 10000 });
    await cardInput.fill(cardNumber);
  }

  // EXPIRY
  async fillExpiry(expiry: string) {
    const expiryInput = this.page
      .frameLocator("iframe[title*='expiration']")
      .locator('input');

    await expiryInput.waitFor({ state: 'visible', timeout: 10000 });
    await expiryInput.fill(expiry);
  }

  // CVC
  async fillCVC(cvc: string) {
    const cvcInput = this.page
      .frameLocator("iframe[title*='CVC']")
      .locator('input');

    await cvcInput.waitFor({ state: 'visible', timeout: 10000 });
    await cvcInput.fill(cvc);
  }

  // SUBMIT
  async submitPayment() {
    const submitButton = this.page.locator(
      "button:has-text('Pay'), button:has-text('Submit'), button[type='submit']"
    );

    await submitButton.waitFor({ state: 'visible', timeout: 15000 });
    await submitButton.click();
  }

  async fillCardDetails(email: string) 
  {
    // await this.fillEmail(email);
    await this.fillCardNumber('4242424242424242');
    await this.fillExpiry('1227');
    await this.fillCVC('987');
  }
}