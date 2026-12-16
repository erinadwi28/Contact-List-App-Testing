import {Page, Locator} from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.emailInput =
        page.getByRole('textbox', { name: 'Email' });

        this.passwordInput =
        page.getByRole('textbox', { name: 'Password' });

        this.submitButton =
        page.getByRole('button', { name: 'Submit' })

        this.errorMessage =
        page.locator('[data-test="error"]');
    }

    async goto() {
        await this.page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    }

    async login(email: string, password: string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

}