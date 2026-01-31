const { test, expect } = require('@playwright/test');
const { play, fun } = require('./functions');

console.log('now writing ' + play())

let context;
let page;

test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    await context.tracing.start({
        snapshot: true,
        screenshots: true
    });

    page = await context.newPage();

});

test.afterAll(async () => {
    await context.tracing.stop({ path: 'first.zip' })
})

test.skip('test', async ({ }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(5).click();
});