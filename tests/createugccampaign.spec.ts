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
  await home.goToBusinessLogin();

  await login.login('dipesh_n+qa@veelapp.com', 'Test@123');

  page.waitForLoadState('domcontentloaded');

await dashboard.goToCampaignDashboard();
  await dashboard.opensidenav();
  await dashboard.createCampaign();
  
  await campaign.selectCampaignType();
  await campaign.fillBasicDetails();
  await campaign.selectContentDetails();
  await campaign.selectCreator();
  await campaign.addReward();
  await campaign.publishCampaignPayLater();
  await campaign.verifyCampaignSuccess();
});