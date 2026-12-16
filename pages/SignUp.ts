import {Page, Locator} from '@playwright/test';

export class SignupPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstNameInput =
        page.getByRole('textbox', { name: 'First Name' });

        this.lastNameInput =
        page.getByRole('textbox', { name: 'Last Name' })

        this.emailInput =
        page.getByRole('textbox', { name: 'Email' });

        this.passwordInput =
        page.getByRole('textbox', { name: 'Password' });

        this.submitButton =
        page.getByRole('button', { name: 'Submit' })

        this.errorMessage =
        page.locator('[data-test="error"');
    }

    async goto() {
        await this.page.goto('https://thinking-tester-contact-list.herokuapp.com/addUser');
    }

    async signup(firstName: string, lastName: string, email: string, password: string){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}