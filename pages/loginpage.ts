import { Page, expect } from '@playwright/test';
import { time } from 'node:console';

export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    const emailInput = this.page.getByTestId('auth-input-email');
    const passwordInput = this.page.getByTestId('login-input-password');
    const loginBtn = this.page.getByTestId('login-button-submit');


    await this.page.goto('https://qa.veel.dev/users/auth');
    // await expect(emailInput).toBeVisible();
    await emailInput.fill(email);

    await this.page.getByTestId('auth-button-continue').click();
    // await expec t(passwordInput).toBeVisible();
    await passwordInput.fill(password);

    // await expect(loginBtn).toBeVisible();
    await loginBtn.click({ timeout: 30000 });
    // await this.page.waitForTimeout(20000);
  }
}