import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login';
import users from '../tests-data/users.json';

test.describe('Login Testing', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('TC01 - Login valid user', async ({ page }) => {
        await loginPage.login(
            users.LoginUser.email,
            users.LoginUser.password
        );
        await expect(
            page.getByRole('heading', { name: 'Contact List' })).toBeVisible();
    });

});