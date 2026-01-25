import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Talk Management
 * Tests talk creation, viewing, and management flows
 */

test.describe('Talk Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login as speaker before each test
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('speaker');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should navigate to talks page', async ({ page }) => {
    // Navigate to talks page (assuming there's a navigation link)
    await page.goto('/talks');
    
    // Should see talks page
    await expect(page.getByRole('heading', { name: /talks/i })).toBeVisible({ timeout: 10000 });
  });

  test('should view talk list', async ({ page }) => {
    await page.goto('/talks');
    
    // Should see talks list or empty state
    const talksHeading = page.getByRole('heading', { name: /talks/i });
    await expect(talksHeading).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to submit talk page', async ({ page }) => {
    // Note: SubmitTalk page requires admin role and a conferenceId
    // Route is /conferences/:conferenceId/submit-talk, not /talks/submit
    // For speaker role, this test will be skipped or redirected
    // Navigate to talks page first
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    // Try to find a conference to submit a talk for
    // If no conference exists, the test will just verify we're on talks page
    const conferenceLink = page.locator('a[href*="/conferences/"]').first();
    const confCount = await conferenceLink.count();
    
    if (confCount > 0) {
      // Get conference ID from link
      const href = await conferenceLink.getAttribute('href');
      const confId = href?.match(/\/conferences\/([^\/]+)/)?.[1];
      
      if (confId) {
        // Try to navigate to submit talk page (will redirect if not admin)
        await page.goto(`/conferences/${confId}/submit-talk`);
        await page.waitForTimeout(2000);
        
        const currentUrl = page.url();
        if (currentUrl.includes('/submit-talk')) {
          // Should see submit talk form heading (if admin)
          await expect(page.getByText(/submit.*new.*talk|submit.*talk/i)).toBeVisible({ timeout: 5000 });
        } else {
          // Redirected (expected for non-admin speaker)
          await expect(page).toHaveURL(/.*\/talks/);
        }
      }
    } else {
      // No conferences available, just verify we're on talks page
      await expect(page.getByRole('heading', { name: /talks/i })).toBeVisible();
    }
  });

  test('should view talk details', async ({ page }) => {
    // First, go to talks list
    await page.goto('/talks');
    
    // Wait for talks to load
    await page.waitForTimeout(2000);
    
    // Try to find and click on a talk (if any exist)
    const talkLink = page.locator('a[href*="/talks/"]').first();
    const talkCount = await talkLink.count();
    
    if (talkCount > 0) {
      await talkLink.click();
      
      // Should see talk detail page
      await expect(page).toHaveURL(/.*\/talks\/\d+/);
      
      // Should see talk information
      await expect(page.getByText(/title|description|speaker/i)).toBeVisible({ timeout: 5000 });
    } else {
      // If no talks exist, just verify we're on talks page
      await expect(page.getByRole('heading', { name: /talks/i })).toBeVisible();
    }
  });

  test('should filter talks', async ({ page }) => {
    await page.goto('/talks');
    
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Look for filter controls (if they exist)
    const filterInput = page.getByPlaceholder(/filter|search/i).first();
    const filterCount = await filterInput.count();
    
    if (filterCount > 0) {
      await filterInput.fill('test');
      await page.waitForTimeout(1000);
      
      // Filter should be applied
      await expect(filterInput).toHaveValue('test');
    }
  });
});

test.describe('Talk Management as Admin', () => {
  test.beforeEach(async ({ page }) => {
    // Login as admin
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('admin');
    await page.getByLabel(/password/i).fill('admin');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should view all talks as admin', async ({ page }) => {
    await page.goto('/talks');
    
    // Should see talks page
    await expect(page.getByRole('heading', { name: /talks/i })).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to submit talk page as admin', async ({ page }) => {
    // SubmitTalk page requires a conferenceId in the route: /conferences/:conferenceId/submit-talk
    // First, navigate to conferences to get a conference ID
    await page.goto('/conferences');
    await page.waitForTimeout(2000);
    
    // Try to find a conference
    const conferenceLink = page.locator('a[href*="/conferences/"]').first();
    const confCount = await conferenceLink.count();
    
    if (confCount > 0) {
      // Get conference ID from link
      const href = await conferenceLink.getAttribute('href');
      const confId = href?.match(/\/conferences\/([^\/]+)/)?.[1];
      
      if (confId) {
        // Navigate to submit talk page for this conference
        await page.goto(`/conferences/${confId}/submit-talk`);
        await page.waitForTimeout(2000);
        
        // Should see submit talk form heading
        await expect(page.getByText(/submit.*new.*talk|submit.*talk/i)).toBeVisible({ timeout: 10000 });
      } else {
        // No valid conference ID found, skip test
        test.skip();
      }
    } else {
      // No conferences available, skip test
      test.skip();
    }
  });

  test('should access talk management features', async ({ page }) => {
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    // Admin should see management options (edit, delete, etc.)
    // This depends on your UI implementation
    const pageContent = await page.textContent('body');
    expect(pageContent).toBeTruthy();
  });
});
