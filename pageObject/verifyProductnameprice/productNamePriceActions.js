import { ProductNamePricePage } from './productNamePriceObjects.js';

export class ProductNamePriceActions {
    constructor(page) {
        this.page = page;
        this.productPage = new ProductNamePricePage(page);
    }

    // Get all product names from cart or checkout
    async getProductNames() {
        const names = await this.productPage.cartItemNames.allTextContents();
        return names;
    }

    // Get all product prices from cart or checkout
    async getProductPrices() {
        const prices = await this.productPage.cartItemPrices.allTextContents();
        return prices.map(price => parseFloat(price.replace('$', '')));
    }

    // Get subtotal value
    async getSubtotal() {
        const subtotalText = await this.productPage.subtotal.textContent();
        const match = subtotalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Get tax value
    async getTax() {
        const taxText = await this.productPage.tax.textContent();
        const match = taxText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Get total value
    async getTotal() {
        const totalText = await this.productPage.total.textContent();
        const match = totalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Calculate expected total from prices
    calculateExpectedTotal(prices) {
        return prices.reduce((sum, price) => sum + price, 0);
    }

    // Verify product details
    async verifyProductDetails(expectedNames) {
        const actualNames = await this.getProductNames();
        return {
            actualNames,
            expectedNames,
            match: expectedNames.every(name => actualNames.includes(name))
        };
    }

    // Verify total calculation
    async verifyTotalCalculation() {
        const subtotal = await this.getSubtotal();
        const tax = await this.getTax();
        const total = await this.getTotal();
        const expectedTotal = subtotal + tax;

        return {
            subtotal,
            tax,
            total,
            expectedTotal,
            isCorrect: Math.abs(total - expectedTotal) < 0.01 // Allow for floating point precision
        };
    }
}
