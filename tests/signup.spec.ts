import {test, expect} from '@playwright/test';
import { SignupPage } from '../pages/SignUp';
import users from '../tests-data/users.json';

test.describe('Signup Testing', () => {

    let signupPage: SignupPage;

    test.beforeEach(async({page})=>{
        signupPage = new SignupPage(page);
        await signupPage.goto();
    });

    test('TC02 - Add User', async({page})=> {
        await signupPage.signup(
            users.AddUser.firstName,
            users.AddUser.lastName,
            users.AddUser.email,
            users.AddUser.password
        )
    });

});