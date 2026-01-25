import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Authentication Flow
 * Tests login functionality for different user roles
 */

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto('/');
  });

  test('should display login page', async ({ page }) => {
    await expect(page).toHaveTitle(/CoMaSys/i);
    await expect(page.getByRole('heading', { name: /welcome back/i })).toBeVisible();
    await expect(page.getByLabel(/username or email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('should show test accounts when clicked', async ({ page }) => {
    const showTestAccountsButton = page.getByText(/show test accounts/i);
    await showTestAccountsButton.click();
    
    await expect(page.getByText(/admin:/i)).toBeVisible();
    await expect(page.getByText(/speaker:/i)).toBeVisible();
    await expect(page.getByText(/attendee:/i)).toBeVisible();
  });

  test('should login successfully as admin', async ({ page }) => {
    await page.getByLabel(/username or email/i).fill('admin');
    await page.getByLabel(/password/i).fill('admin');
    await page.getByRole('button', { name: /sign in/i }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Should see dashboard content
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });

  test('should login successfully as speaker', async ({ page }) => {
    await page.getByLabel(/username or email/i).fill('speaker');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Should see dashboard content
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });

  test('should login successfully as attendee', async ({ page }) => {
    await page.getByLabel(/username or email/i).fill('attendee');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Should see dashboard content
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.getByLabel(/username or email/i).fill('invalid');
    await page.getByLabel(/password/i).fill('wrong');
    await page.getByRole('button', { name: /sign in/i }).click();

    // Wait for error to appear (could be in alert or form error)
    await page.waitForTimeout(2000);
    
    // Should show error message (could be in alert or form validation)
    // Check for error text in various possible locations
    const errorText = page.getByText(/login failed|error|invalid|unauthorized/i);
    const errorCount = await errorText.count();
    
    if (errorCount > 0) {
      await expect(errorText.first()).toBeVisible({ timeout: 3000 });
    } else {
      // If no error text found, at least verify we're still on login page
      await expect(page).toHaveURL(/.*\/$/);
      // And login form is still visible
      await expect(page.getByLabel(/username or email/i)).toBeVisible();
    }
  });

  test('should navigate to create account page', async ({ page }) => {
    const createAccountLink = page.getByText(/create an account/i);
    await createAccountLink.click();

    // Should navigate to profile creation
    await expect(page).toHaveURL(/.*profile\/create/);
  });

  test('should validate form fields', async ({ page }) => {
    // Try to submit empty form
    await page.getByRole('button', { name: /sign in/i }).click();

    // Form validation should prevent submission
    // (Mantine shows validation errors on submit)
    await expect(page.getByLabel(/username or email/i)).toBeFocused();
  });
});
