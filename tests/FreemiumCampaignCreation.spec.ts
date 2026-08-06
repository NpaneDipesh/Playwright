import { SignUpPage } from '../pages/signuppage';
import { BusinessInfoPage } from '../pages/Businessinfopage';
import { StripePaymentPage } from '../pages/stripepage';
import { test, expect } from '@playwright/test';

test('Sign up and Subscription', async ({ page }) => {
  test.setTimeout(90000); // this flow is long (signup + OTP + video-heavy campaign page) — give it real room
//   await page.setViewportSize({ width: 1920, height: 1080 });
  const signup = new SignUpPage(page);
  const businessInfo = new BusinessInfoPage(page);
  const stripePage = new StripePaymentPage(page);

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

  // Direct navigation to the Campaigns page — confirmed working
  await page.goto('https://qa.veel.dev/campaigns/all', { waitUntil: 'domcontentloaded', timeout: 20000 });

await page.locator("(//div[@id='combined-list-tour-content'])[1]").click();

await page.locator("(//div[@id='combined-list-tour-content'])[1]").click({
    button: 'right',
  });

// const createCampaignBtn = page.getByTestId('create-campaign');
// await expect(createCampaignBtn).toBeVisible({ timeout: 15000 });
// await createCampaignBtn.click();
  
  const ugcCampaignCard = page
    .locator('[data-slot="card"]')
    .filter({ has: page.getByText('UGC Campaign', { exact: true }) });
  await expect(ugcCampaignCard).toBeVisible({ timeout: 15000 });
  await ugcCampaignCard.click();
  
  const continueBtn = page.getByRole('button', { name: 'Continue' });
  await expect(continueBtn).toBeVisible({ timeout: 10000 });
  await continueBtn.click();
  
  await page.getByPlaceholder('Enter your business name.').fill('Test Business');
  await page.getByPlaceholder('https://yourbusiness.com').fill('https://testbusiness.com');
  
  const lifestyleOption = page.getByText('Lifestyle');
  await expect(lifestyleOption).toBeVisible({ timeout: 10000 });
  await lifestyleOption.click();
  await page.getByText('Travel', { exact: true }).click();
  await page.getByText('Others', { exact: true }).click();
  
  await page.getByTestId('onboarding-button-submit').click();
});