import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.locator('body').click();
  await page.locator('body').click();
  await page.locator('body').click();
  await page.locator('body').click();
  await page.locator('body').click();
  await page.goto('https://www.facebook.com/');
  await page.getByTestId('royal-email').click();
  await page.getByTestId('royal-email').fill('0983814115');
  await page.locator('#passContainer').click();
  await page.getByTestId('royal-pass').fill('271047xyz');
  await page.screenshot({ path: 'img/facebook.png' });
  await page.getByTestId('royal-login-button').click();
  await page.goto('https://www.facebook.com/login/?privacy_mutation_token=eyJ0eXBlIjowLCJjcmVhdGlvbl90aW1lIjoxNzY4ODA3MjM2LCJjYWxsc2l0ZV9pZCI6MzgxMjI5MDc5NTc1OTQ2fQ%3D%3D&next');
  //await expect(page.getByText('The password that you\'ve')).toBeVisible();
  await page.getByText('The password that you\'ve').click();
});

test ('test screenshot full page', async ({ page }) => {
  await page.goto('https://rmuti.ac.th/one/rmuti-one/');
  await page.screenshot({ path: 'img/rmutifullpage.png', fullPage: true });
});