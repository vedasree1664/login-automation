const { test, expect } = require('@playwright/test');

test('Verify successful logout', async ({ page }) => {

    // Navigate to the application
    await page.goto('https://www.saucedemo.com/');

    // Login with valid credentials
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Open the menu
    await page.locator('#react-burger-menu-btn').click();

    // Click Logout
    await page.locator('#logout_sidebar_link').click();

    // Verify successful logout
    await expect(page).toHaveURL('https://www.saucedemo.com/');

});
