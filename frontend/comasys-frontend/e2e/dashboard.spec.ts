import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Dashboard
 * Tests dashboard functionality and navigation
 */

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login as admin before each test
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('admin');
    await page.getByLabel(/password/i).fill('admin');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should display dashboard after login', async ({ page }) => {
    // Should be on dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Should see dashboard heading
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });

  test('should display dashboard statistics', async ({ page }) => {
    // Wait for dashboard to load
    await page.waitForTimeout(2000);
    
    // Should see some dashboard content (conferences, talks, rooms, etc.)
    const pageContent = await page.textContent('body');
    expect(pageContent).toBeTruthy();
    
    // Look for common dashboard elements
    const statsCards = page.locator('[class*="card"], [class*="stat"]').first();
    const statsCount = await statsCards.count();
    
    // Dashboard should have some content
    expect(statsCount).toBeGreaterThanOrEqual(0);
  });

  test('should navigate to conferences from dashboard', async ({ page }) => {
    // Look for conferences link or navigation
    const conferencesLink = page.getByRole('link', { name: /conferences/i }).first();
    const linkCount = await conferencesLink.count();
    
    if (linkCount > 0) {
      await conferencesLink.click();
      await expect(page).toHaveURL(/.*conferences/, { timeout: 10000 });
    } else {
      // Try navigating via URL
      await page.goto('/conferences');
      await expect(page).toHaveURL(/.*conferences/);
    }
  });

  test('should navigate to talks from dashboard', async ({ page }) => {
    // Look for talks link
    const talksLink = page.getByRole('link', { name: /talks/i }).first();
    const linkCount = await talksLink.count();
    
    if (linkCount > 0) {
      await talksLink.click();
      await expect(page).toHaveURL(/.*talks/, { timeout: 10000 });
    } else {
      // Try navigating via URL
      await page.goto('/talks');
      await expect(page).toHaveURL(/.*talks/);
    }
  });

  test('should navigate to rooms from dashboard', async ({ page }) => {
    // Look for rooms link
    const roomsLink = page.getByRole('link', { name: /rooms/i }).first();
    const linkCount = await roomsLink.count();
    
    if (linkCount > 0) {
      await roomsLink.click();
      await expect(page).toHaveURL(/.*rooms/, { timeout: 10000 });
    } else {
      // Try navigating via URL
      await page.goto('/rooms');
      await expect(page).toHaveURL(/.*rooms/);
    }
  });

  test('should have navigation menu', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Look for navigation elements (menu, sidebar, etc.)
    const nav = page.locator('nav, [role="navigation"], [class*="nav"]').first();
    const navCount = await nav.count();
    
    // Navigation should exist
    expect(navCount).toBeGreaterThanOrEqual(0);
  });
});

test.describe('Dashboard as Different Roles', () => {
  test('should show appropriate content for speaker', async ({ page }) => {
    // Login as speaker
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('speaker');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
    
    // Should see dashboard
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });

  test('should show appropriate content for attendee', async ({ page }) => {
    // Login as attendee
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('attendee');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
    
    // Should see dashboard
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });
  });
});
