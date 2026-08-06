
import { Page, expect } from "@playwright/test";

export class SignUpPage {
    constructor(private page: Page) {}

    async goToAuthPage() {
        await this.page.goto('https://qa.veel.dev/users/auth', {
          waitUntil: 'domcontentloaded',
        });
      }

// async signupwithemail(){
//     const signupwithemailbtn = this.page.getByTestId("sign-up-with-third-party-email");
//     await expect(signupwithemailbtn).toBeVisible(); 
//     await signupwithemailbtn.click();
// }

async fillSignupForm(
    email: string,
    fullname: string,
    password: string
) {
    // Enter email
    await this.page.getByTestId('auth-input-email').fill(email);

    // Continue to signup details modal
    await this.page.getByTestId('auth-button-continue').click();

    // Fill signup details
    await this.page.getByTestId('signup-field-fullname').click();

    await this.page
        .getByLabel('Full Name')
        .fill(fullname);
   

    await this.page
        .locator('#signup-input-password')
        .fill(password);

    // Select country
    await this.page
        .getByTestId('signup-select-country-trigger')
        .click();

    await this.page.keyboard.type('u');

    await this.page
        .getByText('United States', { exact: true })
        .click();
}
async enterVerificationCode(code: string) {
    const verificationCodeInput = this.page.locator("(//input[@autocomplete='one-time-code'])[1]");
    await expect(verificationCodeInput).toBeVisible();
    await verificationCodeInput.fill(code);

    const verifybtn = this.page.locator("//button[normalize-space()='Verify Email']");
    await expect(verifybtn).toBeVisible();
    await verifybtn.click();
}
}