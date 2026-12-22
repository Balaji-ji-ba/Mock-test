import { test, expect } from '@playwright/test';

test ('title and homepage' , async ({page}) => {

    await page.goto('https://demoqa.com/');

    await expect(page). toHaveURL('https://demoqa.com/');

    await expect(page.locator('img[src="/assets/Toolsqa-DZdwt2ul.jpg"]')).toBeVisible();

    await page.getByRole('heading', { name: 'Elements' }).click();

    await expect(page).toHaveURL('https://demoqa.com/elements');

    

});