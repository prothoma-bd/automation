import { LoginPage } from './loginObjects.js';

export class LoginActions {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
    }

    // Navigate to the login page
    async navigateToLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // Perform login with username and password
    async login(username, password) {
        await this.loginPage.usernameInput.fill(username);
        await this.loginPage.passwordInput.fill(password);
        await this.loginPage.loginButton.click();
    }

    // Get error message text
    async getErrorMessage() {
        return await this.loginPage.errorMessage.textContent();
    }

    // Check if error message is visible
    async isErrorMessageVisible() {
        return await this.loginPage.errorMessage.isVisible();
    }

    // Clear login form
    async clearLoginForm() {
        await this.loginPage.usernameInput.clear();
        await this.loginPage.passwordInput.clear();
    }
}
