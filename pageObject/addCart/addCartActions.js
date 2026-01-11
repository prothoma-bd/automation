import { AddCartPage } from './addCartObjects.js';

export class AddCartActions {
    constructor(page) {
        this.page = page;
        this.addCartPage = new AddCartPage(page);
    }

    // Add a specific product to cart by name
    async addProductToCart(productName) {
        const button = this.addCartPage.getAddToCartButton(productName);
        if (button) {
            await button.click();
        } else {
            throw new Error(`Product "${productName}" not found`);
        }
    }

    // Add multiple products to cart
    async addMultipleProducts(productNames) {
        for (const productName of productNames) {
            await this.addProductToCart(productName);
        }
    }

    // Get the cart item count
    async getCartItemCount() {
        const isVisible = await this.addCartPage.shoppingCartBadge.isVisible();
        if (isVisible) {
            const count = await this.addCartPage.shoppingCartBadge.textContent();
            return parseInt(count);
        }
        return 0;
    }

    // Navigate to shopping cart
    async goToCart() {
        await this.addCartPage.shoppingCartLink.click();
    }

    // Add first N products to cart
    async addFirstNProducts(count) {
        const products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ];

        const productsToAdd = products.slice(0, count);
        await this.addMultipleProducts(productsToAdd);
        return productsToAdd;
    }
}
