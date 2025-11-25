import { test, expect } from '@playwright/test';

test('redirects to login if not authenticated', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/login/);
});