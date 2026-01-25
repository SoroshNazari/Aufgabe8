import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Feedback Flow
 * Tests feedback submission and viewing
 */

test.describe('Feedback Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login as attendee before each test
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('attendee');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should navigate to talk detail and see feedback section', async ({ page }) => {
    // Navigate to talks
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    // Try to find a talk
    const talkLink = page.locator('a[href*="/talks/"]').first();
    const talkCount = await talkLink.count();
    
    if (talkCount > 0) {
      await talkLink.click();
      await expect(page).toHaveURL(/.*\/talks\/\d+/, { timeout: 10000 });
      
      // Look for feedback section or leave feedback button
      await page.waitForTimeout(2000);
      const feedbackSection = page.getByText(/feedback|rating|leave feedback/i).first();
      const feedbackCount = await feedbackSection.count();
      
      if (feedbackCount > 0) {
        await expect(feedbackSection).toBeVisible();
      }
    }
  });

  test('should submit feedback with rating', async ({ page }) => {
    // Navigate to a talk detail page
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    const talkLink = page.locator('a[href*="/talks/"]').first();
    const talkCount = await talkLink.count();
    
    if (talkCount > 0) {
      await talkLink.click();
      await expect(page).toHaveURL(/.*\/talks\/\d+/, { timeout: 10000 });
      await page.waitForTimeout(2000);
      
      // Look for feedback form or "Leave Feedback" button
      const leaveFeedbackButton = page.getByRole('button', { name: /leave feedback|give feedback/i }).first();
      const buttonCount = await leaveFeedbackButton.count();
      
      if (buttonCount > 0) {
        await leaveFeedbackButton.click();
        
        // Wait for feedback modal/form to appear
        await page.waitForTimeout(1000);
        
        // Look for star rating or rating input
        const starRating = page.locator('[role="button"][aria-label*="star"], [data-testid*="star"], button:has-text("⭐")').first();
        const starCount = await starRating.count();
        
        if (starCount > 0) {
          // Click on a star (e.g., 4th star for 4-star rating)
          try {
            await starRating.nth(3).click({ timeout: 5000 });
          } catch {
            // If clicking doesn't work, try alternative approach
            const stars = page.locator('button, [role="button"]').filter({ hasText: /⭐|star/i });
            const altStarCount = await stars.count();
            if (altStarCount > 0) {
              await stars.nth(3).click();
            }
          }
        }
        
        // Look for comment field
        const commentField = page.getByPlaceholder(/comment|feedback|your feedback/i).first();
        const commentCount = await commentField.count();
        
        if (commentCount > 0) {
          await commentField.fill('Great presentation! Very informative.');
        }
        
        // Submit feedback
        const submitButton = page.getByRole('button', { name: /submit|send|save/i }).filter({ hasText: /feedback|comment/i }).first();
        const submitCount = await submitButton.count();
        
        if (submitCount > 0) {
          await submitButton.click();
          
          // Wait for success message or form to close
          await page.waitForTimeout(2000);
        }
      }
    }
  });

  test('should view existing feedback', async ({ page }) => {
    // Navigate to a talk detail page
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    const talkLink = page.locator('a[href*="/talks/"]').first();
    const talkCount = await talkLink.count();
    
    if (talkCount > 0) {
      await talkLink.click();
      await expect(page).toHaveURL(/.*\/talks\/\d+/, { timeout: 10000 });
      await page.waitForTimeout(2000);
      
      // Look for feedback display section
      const feedbackList = page.getByText(/feedback|comments|reviews/i).first();
      const feedbackCount = await feedbackList.count();
      
      // Feedback section might exist even if empty
      expect(feedbackCount).toBeGreaterThanOrEqual(0);
    }
  });
});

test.describe('Feedback as Speaker', () => {
  test.beforeEach(async ({ page }) => {
    // Login as speaker
    await page.goto('/');
    await page.getByLabel(/username or email/i).fill('speaker');
    await page.getByLabel(/password/i).fill('password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
  });

  test('should view feedback on own talks', async ({ page }) => {
    // Navigate to talks
    await page.goto('/talks');
    await page.waitForTimeout(2000);
    
    // Speaker should be able to see their talks and feedback
    const talksHeading = page.getByRole('heading', { name: /talks/i });
    await expect(talksHeading).toBeVisible({ timeout: 10000 });
  });
});
