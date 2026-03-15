// 1. import package playwright test
import { test, expect } from '@playwright/test';

// 2. create a test
test('facebook page', async ({ page }) => {
  // 3. navigate to facebook page
  await page.goto('https://www.facebook.com/');
  await page.getByRole('img', { name: 'Facebook' }).click();
  await page.getByRole('heading', { name: 'Facebook helps you connect and share with the people in your life.' }).click();
  await page.getByRole('textbox', { name: 'Email address or phone number' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Forgotten password?' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create new account' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Create a Page' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Create a Page' })).toBeVisible();
  await expect(page.getByText(' for a celebrity, brand or business.')).toBeVisible();
});


