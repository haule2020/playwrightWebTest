import { request } from "node:http"

export class HomePage {

    constructor(page) {
        this.page = page

        this.add_to_card_product1 = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
        this.add_to_card_product2 = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
        this.link_product3 = page.locator('[data-test="item-1-title-link"]')
        this.add_to_card_product3 = page.locator('[data-test="add-to-cart"]')
    }

    async addToCard() {
        await this.add_to_card_product1.click()
        await this.add_to_card_product2.click()
        await this.link_product3.click()
        await this.add_to_card_product3.click()
    }
}