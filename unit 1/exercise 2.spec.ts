
import { test, expect } from '@playwright/test';

test('Browser Context and Page Isolation', async ({ browser }) => {

  const Tab1 = await browser.newContext();
  const Tab2 = await browser.newContext();

    const page1 = await Tab1.newPage();
    const page2 = await Tab2.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page1.locator('input[name="username"]').fill('Admin');

    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await expect(page2.locator('input[name="username"]')).toHaveValue('');

    await Tab1.close();
    await Tab2.close();
  });


