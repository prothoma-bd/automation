export class LoginPage {
    constructor(page) {
        this.page = page;
        
        // Locators
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorButton = page.locator('.error-button');
    }
}
