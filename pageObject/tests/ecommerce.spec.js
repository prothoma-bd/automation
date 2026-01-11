import { test, expect } from '@playwright/test';
import { LoginActions } from '../login/loginActions.js';
import { HamburgerMenuActions } from '../hambergerMenu/hambergerActions.js';
import { AddCartActions } from '../addCart/addCartActions.js';
import { CheckoutActions } from '../checkout/checkoutActions.js';
import { ProductNamePriceActions } from '../verifyProductnameprice/productNamePriceActions.js';

test.describe('Complete E-commerce Workflow - SauceDemo', () => {

    test('Complete purchase journey with product and price verification', async ({ page }) => {
        // Initialize all action classes
        const loginActions = new LoginActions(page);
        const hamburgerActions = new HamburgerMenuActions(page);
        const addCartActions = new AddCartActions(page);
        const checkoutActions = new CheckoutActions(page);
        const productActions = new ProductNamePriceActions(page);

        // Configure wait time between steps (in milliseconds)
        // Set to 0 for no wait, or increase for better visibility (e.g., 1000 = 1 second)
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

        // Step 2: Login with standard_user
        stepDurations.push(await measureStep(2, 'Logging in with standard_user', async () => {
            await loginActions.login('standard_user', 'secret_sauce');
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }));

        // Step 3: Reset App State from hamburger menu
        stepDurations.push(await measureStep(3, 'Resetting App State', async () => {
            await hamburgerActions.resetAppState();
        }));

        // Step 4: Add three items to cart
        stepDurations.push(await measureStep(4, 'Adding three items to cart', async () => {
            const addedProducts = await addCartActions.addFirstNProducts(3);
            console.log('   Added products:', addedProducts);
            const cartCount = await addCartActions.getCartItemCount();
            expect(cartCount).toBe(3);
            console.log(`   Cart contains ${cartCount} items`);
        }));

        // Step 5: Navigate to cart
        stepDurations.push(await measureStep(5, 'Navigating to cart', async () => {
            await addCartActions.goToCart();
            await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        }));

        // Step 6: Start checkout
        stepDurations.push(await measureStep(6, 'Starting checkout', async () => {
            await checkoutActions.startCheckout();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
        }));

        // Step 7: Fill customer information
        stepDurations.push(await measureStep(7, 'Filling customer information', async () => {
            await checkoutActions.completeCheckoutInformation('John', 'Doe', '12345');
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
        }));

        // Step 8: Verify product names on final checkout page
        stepDurations.push(await measureStep(8, 'Verifying product names', async () => {
            const productNames = await checkoutActions.getProductNames();
            console.log('   Products in checkout:', productNames);
            const addedProducts = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
            for (const product of addedProducts) {
                expect(productNames).toContain(product);
            }
        }));

        // Step 9: Verify total price calculation
        stepDurations.push(await measureStep(9, 'Verifying total price', async () => {
            const subtotal = await checkoutActions.getSubtotal();
            const tax = await checkoutActions.getTax();
            const total = await checkoutActions.getTotal();
            console.log(`   Subtotal: $${subtotal}`);
            console.log(`   Tax: $${tax}`);
            console.log(`   Total: $${total}`);
            const expectedTotal = subtotal + tax;
            expect(Math.abs(total - expectedTotal)).toBeLessThan(0.01);
        }));

        // Step 10: Finish the purchase
        stepDurations.push(await measureStep(10, 'Completing purchase', async () => {
            await checkoutActions.finishOrder();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        }));

        // Step 11: Verify successful order message
        stepDurations.push(await measureStep(11, 'Verifying order confirmation', async () => {
            const confirmationMessage = await checkoutActions.getConfirmationMessage();
            expect(confirmationMessage).toContain('Thank you for your order');
            console.log('   Confirmation message:', confirmationMessage);
        }));

        // Step 12: Go back to products
        stepDurations.push(await measureStep(12, 'Returning to products page', async () => {
            await checkoutActions.backToProducts();
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }));

        // Step 13: Reset App State again
        stepDurations.push(await measureStep(13, 'Resetting App State again', async () => {
            await hamburgerActions.resetAppState();
        }));

        // Step 14: Logout
        stepDurations.push(await measureStep(14, 'Logging out', async () => {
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
