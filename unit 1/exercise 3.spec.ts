
import { test, expect } from '@playwright/test';

test('Book store page', async ({ page }) => {

    await page.goto('https://demoqa.com/');

    await page.getByText('Book Store Application').click();

    await expect(page.locator('#searchBox')).toBeVisible();

    await page.locator('#searchBox').fill('Git');

    await expect(page.getByText('Git Pocket Guide')).toBeVisible();

    // await expect(page.getByText('Balaji Book')).toBeVisible();


});
