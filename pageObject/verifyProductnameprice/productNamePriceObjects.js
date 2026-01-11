export class ProductNamePricePage {
    constructor(page) {
        this.page = page;

        // Locators for product verification
        this.cartItemNames = page.locator('.cart_item .inventory_item_name');
        this.cartItemPrices = page.locator('.cart_item .inventory_item_price');
        this.checkoutItemNames = page.locator('.cart_item .inventory_item_name');
        this.checkoutItemPrices = page.locator('.cart_item .inventory_item_price');

        // Price summary locators
        this.subtotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');
    }
}
