import { test, expect } from '@playwright/test';

test('Practice form', async ({ page }) => {

  await page.goto('https://demoqa.com/automation-practice-form');

  await page.getByPlaceholder('First Name').fill('Balaji');

  await page.getByPlaceholder('Last Name').fill('Murugesan');

  await page.getByPlaceholder('name@example.com').fill('Balaji.murugesan@example.com');

  await page.getByPlaceholder('Mobile Number').fill('1234567890');

  await page.getByRole('radio', { name: 'Male' }).nth(0).click();

  await page.locator('#subjectsInput').fill('English');

  await page.locator('#subjectsInput').press('Enter');

  await page.getByRole('checkbox',{ name: 'Sports' }).click();
  
  await page.locator("#uploadPicture").setInputFiles("C:\\Users\\G6-Balaji murugesan\\Downloads\\galaxy.jpg");

  await page.locator('#currentAddress').fill('Chennai, Tamil Nadu, 607099');

  await page.locator('#state').click();

  await page.getByText('Haryana', { exact: true }).click();

  await page.locator('#city').click();

  await page.getByText('Karnal', { exact: true }).click();
  
  await page.getByRole('button', { name: 'Submit' }).click();
 
    });