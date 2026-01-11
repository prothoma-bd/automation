import { HamburgerMenuPage } from './hambergerObjects.js';

export class HamburgerMenuActions {
    constructor(page) {
        this.page = page;
        this.hamburgerMenuPage = new HamburgerMenuPage(page);
    }

    // Open the hamburger menu
    async openMenu() {
        await this.hamburgerMenuPage.menuButton.click();
        // Wait for menu to be visible
        await this.hamburgerMenuPage.menuContainer.waitFor({ state: 'visible' });
    }

    // Close the hamburger menu
    async closeMenu() {
        await this.hamburgerMenuPage.closeMenuButton.click();
        await this.hamburgerMenuPage.menuContainer.waitFor({ state: 'hidden' });
    }

    // Reset the application state
    async resetAppState() {
        await this.openMenu();
        await this.hamburgerMenuPage.resetAppStateLink.click();
        await this.closeMenu();
    }

    // Logout from the application
    async logout() {
        await this.openMenu();
        await this.hamburgerMenuPage.logoutLink.click();
    }

    // Navigate to All Items
    async goToAllItems() {
        await this.openMenu();
        await this.hamburgerMenuPage.allItemsLink.click();
    }

    // Navigate to About page
    async goToAbout() {
        await this.openMenu();
        await this.hamburgerMenuPage.aboutLink.click();
    }
}
