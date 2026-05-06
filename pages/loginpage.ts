import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    const emailInput = this.page.getByTestId('login-input-email');
    const passwordInput = this.page.getByTestId('login-input-password');
    const loginBtn = this.page.getByTestId('login-button-submit');

    // await expect(emailInput).toBeVisible();
    await emailInput.fill(email);

    // await expec t(passwordInput).toBeVisible();
    await passwordInput.fill(password);

    // await expect(loginBtn).toBeVisible();
    await loginBtn.click();
    // await this.page.waitForTimeout(20000);
  }
}