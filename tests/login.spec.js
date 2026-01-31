const { test, expect, chromium } = require('@playwright/test');
const { play, fun } = require('./functions');
import { LoginPage } from '../pages/login'
import { HomePage } from '../pages/home'

console.log('now writing ' + play())
const urls = ['https://www.saucedemo.com'];

test.describe('All my tests1', () => {
    for (const url of urls) {

        test(`test login :  ${url}`, async ({ page }) => {
            const Login = new LoginPage(page);
            await page.goto(url);

            await Login.usernameTextBox.fill("22222")

            // await Login.login('standasrd_user','secret_sauce')
        });
}});