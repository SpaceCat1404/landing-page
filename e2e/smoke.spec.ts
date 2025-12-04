import { test, expect } from '@playwright/test';

test('landing page loads and has critical elements', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/GenAI Execution Partner/);

    // Check hero section
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // Check CTA button
    await expect(page.getByRole('button', { name: /Discover/i })).toBeVisible();
});
