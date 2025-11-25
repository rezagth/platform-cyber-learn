import { test, expect } from '@playwright/test';

test.describe('Admin Protection', () => {
  test('should redirect non-admin users away from admin routes', async ({ page }) => {
    await page.goto('/admin');
    // Expect redirect to dashboard or login depending on auth state
    // For unauthenticated user:
    await expect(page).toHaveURL(/.*\/login/);
  });
});
