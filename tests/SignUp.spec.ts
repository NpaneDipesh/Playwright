import { SignUpPage } from '../pages/signuppage';
import { BusinessInfoPage } from '../pages/Businessinfopage';
import { StripePaymentPage } from '../pages/stripepage';
import { test, expect } from '@playwright/test';

test('Sign up and Subscription', async ({ page }) => {
  test.setTimeout(90000);
  const signup = new SignUpPage(page);
  const randomEmail = `qa+${Math.random().toString(36).substring(2, 10)}@veelapp.com`;

  await page.goto('https://qa.veel.dev/users/auth');
  await page.getByTestId('auth-input-email').fill(randomEmail);
  await page.getByTestId('auth-button-continue').click();

  await page.getByTestId('signup-input-fullname').fill('Dipesh Neupane');
  await page.getByTestId('signup-select-country-trigger').click();
  await page.getByTestId('signup-select-country-US').getByText('United States').click();
  await page.getByTestId('signup-input-password').fill('Test@123');
  await page.getByTestId('signup-button-submit').click();

  await page.getByTestId('verify-email-input-otp').fill('999999');
  await page.getByTestId('verify-email-button-submit').click();

  await expect(
    page.getByText('Code verified. Taking you to the next step…')
  ).toBeVisible();

  await page.waitForURL('**/campaigns/home**', { timeout: 30000 });
});