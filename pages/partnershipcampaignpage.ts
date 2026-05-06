import { Page, expect } from '@playwright/test';

export class CampaignPage {
  constructor(private page: Page) {}

  async selectCampaignType() {
    const partnershipcampaign = this.page.locator("//span[normalize-space()='Partnership Program']");
    await expect(partnershipcampaign).toBeVisible();
    await partnershipcampaign.click();

    const continueBtn = this.page.getByTestId('continue-campaign-button');
    await expect(continueBtn).toBeVisible();
    await continueBtn.click();
  }

   async fillBasicDetails() {
    const brand = this.page.locator("//span[normalize-space()='Building Engagement']");
    await expect(brand).toBeVisible();
    await brand.click();

    const duration = this.page.locator("//p[normalize-space()='Monthly']");
    await expect(duration).toBeVisible();
    await duration.click();

    const sharingplatform = this.page.locator("//p[normalize-space()='Monthly']");
    await expect(sharingplatform).toBeVisible();  
    await sharingplatform.click();

    const configureusagerights = this.page.locator("//span[normalize-space()='Configure Your Content Usage and Rights']");
    await expect(configureusagerights).toBeVisible();
    await configureusagerights.click();

    const jointownership = this.page.locator("//h5[normalize-space()='Joint Ownership']");
    await expect(jointownership).toBeVisible(); 
    await jointownership.click();

    const usagerights = this.page.locator("//label[normalize-space()='Organic Social Posts']");
    await expect(usagerights).toBeVisible();
    await usagerights.click();

    const usageduration = this.page.locator("//span[normalize-space()='3 months']");
    await expect(usageduration).toBeVisible();
    await usageduration.click();

    const doneBtn = this.page.locator("//button[normalize-space()='Done']");
    await expect(doneBtn).toBeVisible();
    await doneBtn.click();

    const collabscope = this.page.getByPlaceholder("Provide your collaboration scope(Press Enter to add)");
    await expect(collabscope).toBeVisible();
    await collabscope.fill('this is collabration scope');
    await collabscope.press('Enter');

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
  const selectCreatorBtn = this.page.locator("xpath=(//button[@value='on'])[1]");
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

  const payoutschedule = this.page.locator("//p[normalize-space()='Bi-Weekly']");
  await expect(payoutschedule).toBeVisible();
  await payoutschedule.click();

  const doneBtn = this.page.getByTestId('add-reward-done-button');
  await expect(doneBtn).toBeVisible();
  await doneBtn.click();

  const continueBtn = this.page.getByTestId('publish-btn');
  await expect(continueBtn).toBeVisible();
  await continueBtn.click();
}

async publishCampaignPayLater() {
  const publishbtn = this.page.locator("//button[normalize-space()='Publish Campaign']");
  await expect(publishbtn).toBeVisible();
  await publishbtn.click();

  const payLater = this.page.getByText('Pay Later');
  await expect(payLater).toBeVisible();
  await payLater.click();

  const nameInput = this.page.getByTestId('campaign-name-input');
  await expect(nameInput).toBeVisible();
  await nameInput.fill('new camp automation');

  const finalPublish = this.page.getByTestId('campaign-launch-publish');
  await expect(finalPublish).toBeVisible();
  await finalPublish.click();

  await expect(this.page.getByText('Campaign Successful!')).toBeVisible();

    const gotodashboard = this.page.locator("//span[normalize-space()='Go to Dashboard']");
    await expect(gotodashboard).toBeVisible();
    await gotodashboard.click();
}

async publishCampaignPayNow() {
  const publishbtn = this.page.locator("//button[normalize-space()='Publish Campaign']");
  await expect(publishbtn).toBeVisible();
  await publishbtn.click();

  const nameInput = this.page.getByTestId('campaign-name-input');
  await expect(nameInput).toBeVisible();
  await nameInput.fill('new camp automation');

  const continuebtn = this.page.locator("//button[@data-testid='campaign-launch-publish']");
    await expect(continuebtn).toBeVisible();
    await continuebtn.click();

  const finalPublish = this.page.getByTestId('campaign-launch-publish');
  await expect(finalPublish).toBeVisible();
  await finalPublish.click();

  // const successMsg = this.page.getByText('Campaign Successful!');
  // await successMsg.waitFor({ state: 'visible', timeout: 10000 });
  // await expect(successMsg).toBeVisible();

    const gotodashboard = this.page.locator("//span[normalize-space()='Go to Dashboard']");
    await expect(gotodashboard).toBeVisible();
    await gotodashboard.click();
}

}