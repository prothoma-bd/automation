import { CheckoutPage } from './checkoutObjects.js';

export class CheckoutActions {
    constructor(page) {
        this.page = page;
        this.checkoutPage = new CheckoutPage(page);
    }

    // Start checkout process from cart
    async startCheckout() {
        await this.checkoutPage.checkoutButton.click();
    }

    // Fill customer information
    async fillCustomerInformation(firstName, lastName, postalCode) {
        await this.checkoutPage.firstNameInput.fill(firstName);
        await this.checkoutPage.lastNameInput.fill(lastName);
        await this.checkoutPage.postalCodeInput.fill(postalCode);
    }

    // Continue to checkout overview
    async continueToOverview() {
        await this.checkoutPage.continueButton.click();
    }

    // Complete checkout information step
    async completeCheckoutInformation(firstName = 'Sabina', lastName = 'Sultana', postalCode = '12345') {
        await this.fillCustomerInformation(firstName, lastName, postalCode);
        await this.continueToOverview();
    }

    // Get all product names from checkout overview
    async getProductNames() {
        const names = await this.checkoutPage.itemNames.allTextContents();
        return names;
    }

    // Get all product prices from checkout overview
    async getProductPrices() {
        const prices = await this.checkoutPage.itemPrices.allTextContents();
        return prices;
    }

    // Get subtotal amount
    async getSubtotal() {
        const subtotalText = await this.checkoutPage.subtotalLabel.textContent();
        // Extract number from "Item total: $XX.XX"
        const match = subtotalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Get tax amount
    async getTax() {
        const taxText = await this.checkoutPage.taxLabel.textContent();
        // Extract number from "Tax: $X.XX"
        const match = taxText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Get total amount
    async getTotal() {
        const totalText = await this.checkoutPage.totalLabel.textContent();
        // Extract number from "Total: $XX.XX"
        const match = totalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // Finish the order
    async finishOrder() {
        await this.checkoutPage.finishButton.click();
    }

    // Get confirmation message
    async getConfirmationMessage() {
        const header = await this.checkoutPage.confirmationHeader.textContent();
        return header;
    }

    // Get confirmation text
    async getConfirmationText() {
        const text = await this.checkoutPage.confirmationText.textContent();
        return text;
    }

    // Verify order is complete
    async isOrderComplete() {
        return await this.checkoutPage.confirmationHeader.isVisible();
    }

    // Go back to products page
    async backToProducts() {
        await this.checkoutPage.backHomeButton.click();
    }
}
