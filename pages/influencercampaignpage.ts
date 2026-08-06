import { Page, expect } from '@playwright/test';

export class InfluencerCampaignPage {
  constructor(private page: Page) {}

  async selectCampaignType() {
    const firstCard = this.page.locator("//span[normalize-space()='Influencer Campaign']").first();
    await expect(firstCard).toBeVisible();
    await firstCard.click();

    const continueBtn = this.page.getByTestId('continue-campaign-button');
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
  }

  async fillBasicDetails() {
    const brand = this.page.locator("//span[normalize-space()='Building Engagement']");
    await expect(brand).toBeVisible();
    await brand.click();

    const dialogBtn = this.page.locator("//span[normalize-space()='Online Service']");
    await expect(dialogBtn).toBeVisible();
    await dialogBtn.click();

    const urlInput = this.page.getByPlaceholder("https://example.com/app");
    await expect(urlInput).toBeVisible();
    await urlInput.fill('https://example.com/app');

    const saveChangeBtn = this.page.locator("//button[normalize-space()='Save Changes']");
    await expect(saveChangeBtn).toBeVisible();
    await saveChangeBtn.click();

    const campaignEndDateBtn = this.page.locator("//button[@id='campaign-end-date']");
    await expect(campaignEndDateBtn).toBeVisible();
    await campaignEndDateBtn.click();

    const nextMonthBtn = this.page.locator("(//button[@aria-label='Go to the Next Month'])[1]");
    await expect(nextMonthBtn).toBeVisible();
    await nextMonthBtn.click();

    // const nextMonthBtn2 = this.page.locator("(//button[@aria-label='Go to the Next Month'])[1]");
    // await expect(nextMonthBtn2).toBeVisible();
    // await nextMonthBtn2.click();

    const date28 = this.page.locator("//button[normalize-space()='28']");
    // await expect(date28).toBeVisible();
    await date28.click();

    const scriptInput = this.page.getByTestId('video-script-input');
    await expect(scriptInput).toBeVisible();
    await scriptInput.fill('mnjk');

    const continueBtn = this.page.getByTestId('continue-btn');
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
  }

  async selectContentDetails() {
    const generateScriptBtn = this.page.getByPlaceholder('Provide the script for the video');
    await expect(generateScriptBtn).toBeVisible();
    await generateScriptBtn.fill('Generate video script with AI');

    const landscape = this.page.locator("//span[normalize-space()='Landscape']");
    await expect(landscape).toBeVisible();
    await landscape.click();

    const videoType = this.page.locator("//span[normalize-space()='Before/After']");
    await expect(videoType).toBeVisible();
    await videoType.click();

    const duration = this.page.locator("//span[normalize-space()='30s']");
    await expect(duration).toBeVisible();
    await duration.click();

    const continueBtn = this.page.getByTestId('continue-btn');
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
  }

  async selectCreator() {
    const creatorSearch = this.page.getByPlaceholder('Find Creators with AI');
    await expect(creatorSearch).toBeVisible();
    await creatorSearch.fill('dipesh neupane');
    await creatorSearch.press('Enter');
    
    console.log('Waiting for search results to load...');
    
    const selectCreatorBtn = this.page.locator("(//button[@value='on'])[1]");
    // Increase timeout to wait for search results
    await expect(selectCreatorBtn).toBeVisible({ timeout: 25000 });
    console.log('Creator found');
    
    await selectCreatorBtn.click();
  
    const continueBtn = this.page.getByTestId('continue-btn');
    await expect(continueBtn).toBeVisible({ timeout: 10000 });
    await continueBtn.click();
  }

  async addReward() {
    const cashreward = this.page.locator("//input[@placeholder='0.00']");
    await expect(cashreward).toBeVisible();
    await cashreward.fill('100');

    const addproduct = this.page.getByTestId("product-switch-0");
    await expect(addproduct).toBeVisible();
    await addproduct.click();
    await this.page.getByTestId("ship-product-name-input").click();
    await this.page.getByTestId("ship-product-name-input").fill('product name');
    await this.page.getByTestId("ship-product-url-input").click();
    await this.page.getByTestId("ship-product-url-input").fill('https://example.com/app');
    await this.page.getByTestId("ship-product-worth-currency-trigger").click();
    await this.page.getByText('USD', { exact: true }).click();
    await this.page.getByTestId('ship-product-worth-input').click();
    await this.page.getByTestId('ship-product-worth-input').fill('100');
    await this.page.getByTestId("add-reward-done-button").click();
  }

  
  async publishCampaign() {
    const continuebtn = this.page.getByTestId("publish-btn");
    await expect(continuebtn).toBeVisible();
    await continuebtn.click();

    const publishBtn = this.page.getByTestId('launch-campaign-btn');
    await expect(publishBtn).toBeVisible();
    await publishBtn.click();

    const CreatorInvitationManagement = this.page.locator("//label[normalize-space()='Manual']");
    await expect(CreatorInvitationManagement).toBeVisible();
    await CreatorInvitationManagement.click();

    const campaignname = this.page.getByTestId('campaign-name-input');
    await expect(campaignname).toBeVisible();
    await campaignname.fill('new camp automation');

    const finalPublish = this.page.locator("(//button[@data-testid='campaign-launch-publish'])[1]");
    await expect(finalPublish).toBeVisible();
    await finalPublish.click();
  }

  async verifyCampaignSuccess() {

    const gotodashboard = this.page.getByTestId("go-to-dashboard-btn");
    await expect(gotodashboard).toBeVisible();
    await gotodashboard.click();

  
  }

}

