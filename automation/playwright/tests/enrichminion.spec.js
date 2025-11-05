// tests/enrichminion.spec.js
import { test, expect } from '@playwright/test';

async function login(page, email, password) {
  await page.goto('/login');
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button:has-text("Login")');
  await expect(page).toHaveURL(/dashboard|home/i);
}

test.describe('EnrichMinion - Core Flows', () => {

  test('Signup - valid inputs', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('input[name="name"]', 'QA Automation');
    await page.fill('input[type="email"]', `qatest${Date.now()}@example.com`);
    await page.fill('input[type="password"]', 'StrongPass@123');
    await page.click('button:has-text("Sign Up")');
    await expect(page).toHaveURL(/dashboard|login|verify/i);
  });

  test('Login - valid credentials', async ({ page }) => {
    // Replace credentials with a valid test account
    await login(page, 'testuser@example.com', 'Test@12345');
    await expect(page.locator('text=Logout')).toBeVisible();
  });

  test('Enrichment - CSV Upload (bulk)', async ({ page }) => {
    await login(page, 'testuser@example.com', 'Test@12345');
    await page.goto('/enrichment');
    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.click('button:has-text("Upload")')
    ]);
    await fileChooser.setFiles('Test_File.csv');
    await page.click('button:has-text("Submit")');
    await expect(page.locator('text=Completed').first()).toBeVisible({ timeout: 120000 });
  });

  test('Enrichment - Single lookup', async ({ page }) => {
    await login(page, 'testuser@example.com', 'Test@12345');
    await page.goto('/enrichment');
    await page.fill('input[placeholder*="email"]', 'sample@example.com');
    await page.click('button:has-text("Enrich")');
    await expect(page.locator('text=Success').first()).toBeVisible({ timeout: 30000 });
  });

});
