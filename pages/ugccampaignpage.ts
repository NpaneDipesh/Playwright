import { Page, expect } from '@playwright/test';

export class CampaignPage {
  constructor(private page: Page) {}



  async selectCampaignType() {
    const firstCard = this.page.locator('.flex.items-start').first();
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

    const nextMonthBtn2 = this.page.locator("(//button[@aria-label='Go to the Next Month'])[1]");
    await expect(nextMonthBtn2).toBeVisible();
    await nextMonthBtn2.click();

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
// await this.page.waitForTimeout(25000);
    const selectCreatorBtn = this.page.locator("(//button[@value='on'])[1]");
    await expect(selectCreatorBtn).toBeVisible();
    await selectCreatorBtn.click();

    const continueBtn = this.page.getByTestId('continue-btn');
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
  }

  async addReward() {
    const addRewardBtn = this.page.locator("//button[@aria-label='Add additional reward']");
    await expect(addRewardBtn).toBeVisible();
    await addRewardBtn.click();

    const cashOption = this.page.locator("//button[@id='checkbox-modal-Cash']//div");
    await expect(cashOption).toBeVisible();
    await cashOption.click();

    const amountInput = this.page.locator("//input[@id='offer-amount-input']");
    await expect(amountInput).toBeVisible();
    await amountInput.fill('100');

    const doneBtn = this.page.getByTestId('add-reward-done-button');
    await expect(doneBtn).toBeVisible();
    await doneBtn.click();

  }
  async publishCampaignPayLater() {
    const continuebtn2 = this.page.locator("(//button[normalize-space()='Continue'])[1]");
    await expect(continuebtn2).toBeVisible();
    await continuebtn2.click();

    const launchBtn = this.page.getByTestId('launch-campaign-btn');
    await expect(launchBtn).toBeVisible();
    await launchBtn.click();

    // const startDate = this.page.getByText('Campaign Start DateChoose');
    // await expect(startDate).toBeVisible();
    // await startDate.click();

    // const payLater = this.page.getByText('Pay Later');
    // await expect(payLater).toBeVisible();
    // await payLater.click();

    const nameInput = this.page.getByTestId('campaign-name-input');
    await expect(nameInput).toBeVisible();
    await nameInput.fill('new camp automation');

    const finalPublish = this.page.locator("(//button[@data-testid='campaign-launch-publish'])[1]");
    await expect(finalPublish).toBeVisible();
    await finalPublish.click();
  }

  async verifyCampaignSuccess() {

    await this.page.waitForURL('https://qa.veel.dev/campaigns/onboarding/**');
  
    // const successMsg = this.page.locator("//p[normalize-space()='Your campaign is now live']");
    // await expect(successMsg).toBeVisible({ timeout: 10000 });
  
    // const gotodashboard = this.page.locator("(//span[normalize-space()='Go to Dashboard'])[1]");
    // await expect(gotodashboard).toBeVisible();
    // await gotodashboard.click();
  }

  async publishCampaignPayNow() {
    const continuebtn2 = this.page.locator("(//button[normalize-space()='Continue'])[1]");
    await expect(continuebtn2).toBeVisible();
    await continuebtn2.click();

    const launchBtn = this.page.getByTestId('launch-campaign-btn');
    await expect(launchBtn).toBeVisible();
    await launchBtn.click();

    const nameInput = this.page.getByTestId('campaign-name-input');
    await expect(nameInput).toBeVisible();
    await nameInput.fill('new camp automation');

    const continuebtn = this.page.locator("//button[@data-testid='campaign-launch-publish']");
    await expect(continuebtn).toBeVisible();
    await continuebtn.click();

    const finalPublish = this.page.locator("(//button[@data-testid='campaign-launch-publish'])[1]");
    await expect(finalPublish).toBeVisible();
    await finalPublish.click();

    await this.page.waitForURL('https://qa.veel.dev/campaigns/onboarding/**');

    // const successMsg = this.page.locator("//p[normalize-space()='Your campaign is now live']");
    // await successMsg.waitFor({ state: 'visible', timeout: 10000 });
    // await expect(successMsg).toBeVisible();
    

    // const gotodashboard = this.page.locator("//span[normalize-space()='Go to Dashboard']");
    // await expect(gotodashboard).toBeVisible();
    // await gotodashboard.click();
  }
}

