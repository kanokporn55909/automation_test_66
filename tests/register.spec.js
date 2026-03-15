// Import
import { test, expect } from '@playwright/test';

// Test case for registration 
test('user registration facebook', async ({ page }) => {
  // Navigate to registration page
  await page.goto('https://www.facebook.com/r.php?entry_point=login');
  // Fill registration form
  await page.getByRole('textbox', { name: 'First name' }).fill('kanokporn');
  await page.getByRole('textbox', { name: 'Surname' }).fill('Mahanam');
  await page.getByRole('combobox', { name: 'Day' }).selectOption('18');
  await page.getByRole('combobox', { name: 'Month' }).selectOption('12');
  await page.getByRole('combobox', { name: 'Year' }).selectOption('2002');
  await page.getByRole('radio', { name: 'Female' }).check();
  await page.getByRole('textbox', { name: 'Mobile number or email address' }).fill('0967234084');
  await page.getByRole('textbox', { name: 'New password' }).fill('12345678');
  await page.getByRole('button', { name: 'Sign up' }).click();
});