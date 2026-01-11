import { test, expect } from '@playwright/test';
import { LoginActions } from '../login/loginActions.js';
import { HamburgerMenuActions } from '../hambergerMenu/hambergerActions.js';
import { FilteringCartActions } from '../filteringCart/filteringCartActions.js';
import { AddCartActions } from '../addCart/addCartActions.js';
import { CheckoutActions } from '../checkout/checkoutActions.js';
import { ProductNamePriceActions } from '../verifyProductnameprice/productNamePriceActions.js';

test.describe('Performance Glitch User - E-commerce Workflow with Filtering', () => {

    test('Complete purchase journey with filtering (Z to A)', async ({ page }) => {
        // Initialize all action classes
        const loginActions = new LoginActions(page);
        const hamburgerActions = new HamburgerMenuActions(page);
        const filteringActions = new FilteringCartActions(page);
        const addCartActions = new AddCartActions(page);
        const checkoutActions = new CheckoutActions(page);
        const productActions = new ProductNamePriceActions(page);

        // Configure wait time between steps (in milliseconds)
        const STEP_WAIT_TIME = 5000; // 5 seconds wait between steps

        // Helper function to measure step duration
        const measureStep = async (stepNumber, stepName, stepFunction) => {
            console.log(`\n${'='.repeat(60)}`);
            console.log(`Step ${stepNumber}: ${stepName}`);
            console.log(`${'='.repeat(60)}`);
            const startTime = Date.now();
            await stepFunction();
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);
            console.log(`✓ Completed in ${duration}s`);

            // Wait between steps for visibility
            if (STEP_WAIT_TIME > 0) {
                await page.waitForTimeout(STEP_WAIT_TIME);
            }

            return duration;
        };

        const stepDurations = [];
        const testStartTime = Date.now();

        // Step 1: Navigate to login page
        stepDurations.push(await measureStep(1, 'Navigating to SauceDemo', async () => {
            await loginActions.navigateToLoginPage();
        }));

        // Step 2: Login with performance_glitch_user
        stepDurations.push(await measureStep(2, 'Logging in with performance_glitch_user', async () => {
            await loginActions.login('performance_glitch_user', 'secret_sauce');
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
            console.log('   Note: This user may have slower performance');
        }));

        // Step 3: Reset App State from hamburger menu
        stepDurations.push(await measureStep(3, 'Resetting App State', async () => {
            await hamburgerActions.resetAppState();
        }));

        // Step 4: Filter products by name (Z to A)
        stepDurations.push(await measureStep(4, 'Filtering products by Name (Z to A)', async () => {
            await filteringActions.filterByNameZA();
            const productNames = await filteringActions.getProductNames();
            console.log('   Products after filtering:', productNames);
        }));

        // Step 5: Add first product to cart
        let firstProductName;
        stepDurations.push(await measureStep(5, 'Adding first product to cart', async () => {
            firstProductName = await filteringActions.getFirstProductName();
            console.log('   First product (Z to A):', firstProductName);
            await addCartActions.addProductToCart(firstProductName);
            const cartCount = await addCartActions.getCartItemCount();
            expect(cartCount).toBe(1);
            console.log('   Cart contains 1 item');
        }));

        // Step 6: Navigate to cart
        stepDurations.push(await measureStep(6, 'Navigating to cart', async () => {
            await addCartActions.goToCart();
            await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        }));

        // Step 7: Start checkout
        stepDurations.push(await measureStep(7, 'Starting checkout', async () => {
            await checkoutActions.startCheckout();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
        }));

        // Step 8: Fill customer information
        stepDurations.push(await measureStep(8, 'Filling customer information', async () => {
            await checkoutActions.completeCheckoutInformation('John', 'Doe', '12345');
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
        }));

        // Step 9: Verify product names on final checkout page
        stepDurations.push(await measureStep(9, 'Verifying product names on checkout page', async () => {
            const productNames = await checkoutActions.getProductNames();
            console.log('   Products in checkout:', productNames);
            expect(productNames).toContain(firstProductName);
            console.log('   ✓ Product name verified');
        }));

        // Step 10: Verify total price calculation
        stepDurations.push(await measureStep(10, 'Verifying total price', async () => {
            const subtotal = await checkoutActions.getSubtotal();
            const tax = await checkoutActions.getTax();
            const total = await checkoutActions.getTotal();
            console.log(`   Subtotal: $${subtotal}`);
            console.log(`   Tax: $${tax}`);
            console.log(`   Total: $${total}`);
            const expectedTotal = subtotal + tax;
            expect(Math.abs(total - expectedTotal)).toBeLessThan(0.01);
        }));

        // Step 11: Finish the purchase
        stepDurations.push(await measureStep(11, 'Completing purchase', async () => {
            await checkoutActions.finishOrder();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        }));

        // Step 12: Verify successful order message
        stepDurations.push(await measureStep(12, 'Verifying order confirmation', async () => {
            const confirmationMessage = await checkoutActions.getConfirmationMessage();
            expect(confirmationMessage).toContain('Thank you for your order');
            console.log('   Confirmation message:', confirmationMessage);
        }));

        // Step 13: Go back to products
        stepDurations.push(await measureStep(13, 'Returning to products page', async () => {
            await checkoutActions.backToProducts();
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }));

        // Step 14: Reset App State again
        stepDurations.push(await measureStep(14, 'Resetting App State again', async () => {
            await hamburgerActions.resetAppState();
        }));

        // Step 15: Logout
        stepDurations.push(await measureStep(15, 'Logging out', async () => {
            await hamburgerActions.logout();
            await expect(page).toHaveURL('https://www.saucedemo.com/');
        }));

        // Print summary
        const totalDuration = ((Date.now() - testStartTime) / 1000).toFixed(2);
        console.log(`\n${'='.repeat(60)}`);
        console.log('TEST EXECUTION SUMMARY');
        console.log(`${'='.repeat(60)}`);
        stepDurations.forEach((duration, index) => {
            console.log(`Step ${index + 1}: ${duration}s`);
        });
        console.log(`${'='.repeat(60)}`);
        console.log(`Total Test Duration: ${totalDuration}s`);
        console.log(`${'='.repeat(60)}`);
        console.log('\n✅ Test Completed Successfully!');
    });
});
