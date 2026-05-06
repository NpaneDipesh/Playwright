
import { Page, expect } from "@playwright/test";

export class SignUpPage {
    constructor(private page: Page) {}

async signupwithemail(){
    const signupwithemailbtn = this.page.getByTestId("sign-up-with-third-party-email");
    await expect(signupwithemailbtn).toBeVisible(); 
    await signupwithemailbtn.click();
}

async fillSignupForm(fullname: string, email: string, password: string, confirmPassword: string) {
    const fullNameInput = this.page.locator("//input[@id='signup-input-fullname']");
    await expect(fullNameInput).toBeVisible();
    await fullNameInput.fill(fullname);

    const emailInput = this.page.locator("//input[@id='signup-input-email']");
    await expect(emailInput).toBeVisible();
    await emailInput.fill(email);   

    const passwordInput = this.page.locator("//input[@id='signup-input-password']");
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill(password); 


    const confirmPasswordInput = this.page.locator("//input[@id='signup-input-confirm-password']");
    await expect(confirmPasswordInput).toBeVisible();
    await confirmPasswordInput.fill(confirmPassword); 

    const signupbtn = this.page.locator("//button[@type='submit']");
    await expect(signupbtn).toBeVisible();
    await signupbtn.click();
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