export class HamburgerMenuPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.menuContainer = page.locator('.bm-menu');
        this.allItemsLink = page.locator('#inventory_sidebar_link');
        this.aboutLink = page.locator('#about_sidebar_link');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.resetAppStateLink = page.locator('#reset_sidebar_link');
        this.closeMenuButton = page.locator('#react-burger-cross-btn');
    }
}
