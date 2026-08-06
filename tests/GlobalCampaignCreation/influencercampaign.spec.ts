import { test } from '@playwright/test';
import { HomePage } from '../../pages/homepage';
import { LoginPage } from '../../pages/loginpage';
import { DashboardPage } from '../../pages/dashboardpage';
import { InfluencerCampaignPage } from '../../pages/influencercampaignpage';


test('Create Influencer Campaign', async ({ page }) => {
  test.setTimeout(120000);
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const campaign = new InfluencerCampaignPage(page);

 
  await login.login('dipesh_n+qa@veelapp.com', 'Test@123');

  page.waitForLoadState('domcontentloaded');

await dashboard.goToCampaignDashboard();
await dashboard.createCampaign();
  await campaign.selectCampaignType();
  await campaign.fillBasicDetails();
  await campaign.selectContentDetails();
  await campaign.selectCreator();
  await campaign.addReward();
  // await campaign.publishCampaignPayLater();
  await campaign.publishCampaign();
  await campaign.verifyCampaignSuccess();
});