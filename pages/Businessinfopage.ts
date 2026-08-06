import { Page, expect } from "@playwright/test";

export class BusinessInfoPage {
constructor(private page: Page) {}

async fillBusinessInfo(businessName: string, businessWebsite: string) {

    const businessNameInput = this.page.getByTestId("business-info-input-name");
    await expect(businessNameInput).toBeVisible();
    await businessNameInput.fill(businessName);

    const businessWebsiteInput = this.page.getByTestId("business-info-input-website");
    await expect(businessWebsiteInput).toBeVisible();
    await businessWebsiteInput.fill(businessWebsite);

  
   
        const dropdown = this.page.getByTestId("business-info-select-country-trigger");
      
        await dropdown.click();
      
        const nepalOption = this.page.getByRole('option', { name: 'Nepal' });
      
        await nepalOption.scrollIntoViewIfNeeded();
        await nepalOption.click();

        const continueButton = this.page.getByTestId("business-info-button-submit");
        await expect(continueButton).toBeVisible();
        await continueButton.click();
      }

      
}
