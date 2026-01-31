import { expect } from "@playwright/test"

export class LoginPage {

    constructor(page) {
        this.page = page
        this.usernameTextBox = page.locator('[data-test="username"]')
        this.passwordTextBox = page.locator('[data-test="password"]')
        this.login_button = page.locator('[data-test="login-button"]')
    }

    async login(username, password) {
        await this.usernameTextBox.fill(username)
        await this.passwordTextBox.fill(password)
        await this.login_button.click()
    }

    async gotoLoginPage(url) {
        await this.page.goto(url)
        const currentUrl = this.page.url()
        console.log('currentUrl: ' + currentUrl)
    }

}