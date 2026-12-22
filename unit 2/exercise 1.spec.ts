import { test, expect } from '@playwright/test';

test ('Text Box From' , async({page}) =>{

    await page.goto('https://demoqa.com/text-box');

    await expect(page).toHaveTitle('demosite');

    await page.getByPlaceholder('Full Name').fill('Balaji');

    await page.locator('#userEmail').fill('balaji@gmail.com');

    await page.getByRole('textbox', { name: 'Current Address' }).fill('Chennai');

    await page.locator("//textarea[@id='permanentAddress']").fill('chennai');

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator("#userName")).toBeVisible();

    await expect(page.locator("#userEmail")).toBeVisible();

    await expect(page.locator("textarea#currentAddress")).toBeVisible();

    await expect(page.locator("textarea#permanentAddress")).toBeVisible();

    await expect(page.locator("#output")).toContainText("Balaji");
    await expect(page.locator("#output")).toContainText("balaji@gmail.com");
    await expect(page.locator("#output")).toContainText("Chennai");
    await expect(page.locator("#output")).toContainText("chennai");
 
  });