export class FilteringCartPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.filterDropdown = page.locator('[data-test="product-sort-container"]');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        // Filter options
        this.filterNameAZ = 'az'; // Name (A to Z)
        this.filterNameZA = 'za'; // Name (Z to A)
        this.filterPriceLowHigh = 'lohi'; // Price (low to high)
        this.filterPriceHighLow = 'hilo'; // Price (high to low)
    }
}
