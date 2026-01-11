export class AddCartPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.inventoryItems = page.locator('.inventory_item');
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
        this.shoppingCartLink = page.locator('.shopping_cart_link');

        // Individual product add to cart buttons
        this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.addBikeLightButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.addBoltTShirtButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.addFleeceJacketButton = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
        this.addOnesieButton = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.addRedTShirtButton = page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]');

        // Remove buttons
        this.removeButtons = page.locator('[data-test^="remove-"]');
    }

    // Get add to cart button by product name
    getAddToCartButton(productName) {
        const productMap = {
            'Sauce Labs Backpack': this.addBackpackButton,
            'Sauce Labs Bike Light': this.addBikeLightButton,
            'Sauce Labs Bolt T-Shirt': this.addBoltTShirtButton,
            'Sauce Labs Fleece Jacket': this.addFleeceJacketButton,
            'Sauce Labs Onesie': this.addOnesieButton,
            'Test.allTheThings() T-Shirt (Red)': this.addRedTShirtButton
        };
        return productMap[productName];
    }
}
