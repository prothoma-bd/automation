import { test, expect } from '@playwright/test';
import { LoginActions } from '../login/loginActions.js';

    test.describe.serial('Login Tests - SauceDemo', () => {

    test('Verify error message for locked_out_user', async ({ page }) => {
        // Initialize login actions
        const loginActions = new LoginActions(page);

        // Navigate to SauceDemo login page
        await loginActions.navigateToLoginPage();

        // Attempt login with locked_out_user
        await loginActions.login('locked_out_user', 'secret_sauce');

        // Verify error message is visible
        const isErrorVisible = await loginActions.isErrorMessageVisible();
        expect(isErrorVisible).toBeTruthy();

        // Get and verify the error message text
        const errorMessage = await loginActions.getErrorMessage();
        expect(errorMessage).toContain('Epic sadface: Sorry, this user has been locked out.');

        // Log the error message for reporting
        console.log('Error Message:', errorMessage);
    });

    test('Verify locked_out_user cannot access the application', async ({ page }) => {
        const loginActions = new LoginActions(page);

        // Navigate to login page
        await loginActions.navigateToLoginPage();

        // Try to login with locked_out_user
        await loginActions.login('locked_out_user', 'secret_sauce');

        // Verify user stays on login page (URL should still be login page)
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // Verify error message contains expected text
        const errorText = await loginActions.getErrorMessage();
        expect(errorText).toBe('Epic sadface: Sorry, this user has been locked out.');
    });

    test('Verify error message styling and elements', async ({ page }) => {
        const loginActions = new LoginActions(page);

        // Navigate and attempt login
        await loginActions.navigateToLoginPage();
        await loginActions.login('locked_out_user', 'secret_sauce');

        // Verify error container is visible
        const errorContainer = page.locator('[data-test="error"]');
        await expect(errorContainer).toBeVisible();

        // Verify error button (X button) is present
        const errorButton = page.locator('.error-button');
        await expect(errorButton).toBeVisible();

        // Verify error message content
        await expect(errorContainer).toContainText('locked out');
    });
});
