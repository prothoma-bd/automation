import { FilteringCartPage } from './filteringCartObjects.js';

export class FilteringCartActions {
    constructor(page) {
        this.page = page;
        this.filteringCartPage = new FilteringCartPage(page);
    }

    // Apply filter by selecting from dropdown
    async applyFilter(filterOption) {
        await this.filteringCartPage.filterDropdown.selectOption(filterOption);
        // Wait for products to be sorted
        await this.page.waitForTimeout(500);
    }

    // Filter by Name (A to Z)
    async filterByNameAZ() {
        await this.applyFilter(this.filteringCartPage.filterNameAZ);
    }

    // Filter by Name (Z to A)
    async filterByNameZA() {
        await this.applyFilter(this.filteringCartPage.filterNameZA);
    }

    // Filter by Price (Low to High)
    async filterByPriceLowHigh() {
        await this.applyFilter(this.filteringCartPage.filterPriceLowHigh);
    }

    // Filter by Price (High to Low)
    async filterByPriceHighLow() {
        await this.applyFilter(this.filteringCartPage.filterPriceHighLow);
    }

    // Get all product names after filtering
    async getProductNames() {
        const names = await this.filteringCartPage.productNames.allTextContents();
        return names;
    }

    // Get all product prices after filtering
    async getProductPrices() {
        const prices = await this.filteringCartPage.productPrices.allTextContents();
        return prices;
    }

    // Get the first product name
    async getFirstProductName() {
        const names = await this.getProductNames();
        return names[0];
    }

    // Verify products are sorted by name Z to A
    async verifyNameZASort() {
        const names = await this.getProductNames();
        const sortedNames = [...names].sort().reverse();
        return JSON.stringify(names) === JSON.stringify(sortedNames);
    }
}
