import { test } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { LoginPage } from '../pages/loginpage';
import { DashboardPage } from '../pages/dashboardpage';
import { CampaignPage } from '../pages/ugccampaignpage';

test('Create UGC Campaign', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const campaign = new CampaignPage(page);

  await home.navigate();
  // await home.goToBusinessLogin();

 
//   await dashboard.createCampaign();

await home.goToBusinessLogin();
// page.waitForTimeout(5000);
const googlebtn = page.locator("//button[@data-testid='login-button-google']");
await googlebtn.click();

const googleBtn = page.locator("//button[@data-testid='login-button-google']");

// Wait for popup + click
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  googleBtn.click(),
]);

// ---------------------------
// EMAIL
// ---------------------------
const emailInput = popup.locator("//input[@type='email']");
await emailInput.waitFor({ state: 'visible' });
await emailInput.fill("tqa72449@gmail.com");

const nextBtn = popup.locator("//span[normalize-space()='Next']");
await nextBtn.click();

// ---------------------------
// PASSWORD
// ---------------------------
const passwordInput = popup.locator("//input[@type='password']");
await passwordInput.waitFor({ state: 'visible' });
await passwordInput.fill("Test@123");

const nextBtn1 = popup.locator("//span[normalize-space()='Next']");
await nextBtn1.click();
});