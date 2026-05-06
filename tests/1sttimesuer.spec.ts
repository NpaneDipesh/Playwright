import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SignUpPage } from '../pages/signuppage'; 
import { BusinessInfoPage } from '../pages/Businessinfopage';
import { StripePaymentPage } from '../pages/stripepage';

// import { DashboardPage } from '../pages/dashboardpage';
// import { CampaignPage } from '../pages/partnershipcampaignpage';

test ('1st time user Campaign', async ({ page }) => {
  const home = new HomePage(page);
  const signup = new SignUpPage(page);
const businessinfo = new BusinessInfoPage(page);
const generateTestEmail = () =>
  `qa+${Math.random().toString(36).substring(2, 10)}@veelapp.com`;
const StripePage = new StripePaymentPage(page);

  await home.navigate();
  page.waitForLoadState('domcontentloaded');
  await home.GetStarted();

  await home.explorePlan();
  page.waitForLoadState('domcontentloaded');
  await home.selectProPlan();

await signup.signupwithemail();
await signup.fillSignupForm('Dipesh', generateTestEmail(), 'Test@123', 'Test@123');  

await signup.enterVerificationCode('999999');

await businessinfo.fillBusinessInfo('Dipesh', generateTestEmail());

await StripePage.fillCardDetails( generateTestEmail());

await StripePage.submitPayment();

}
);
