import { test, expect } from '@playwright/test';

test('facebook@social', async ({ page }) => {
    await page.goto('https://www.facebook.com/');
});

test('instagram@social', async ({ page }) => {
    await page.goto('https://www.instagram.com/');
});

test('twitter@social', async ({ page }) => {
    await page.goto('https://x.com/');
});

test('youtube@social', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
});

test.describe('ecommerce@shopping', () => {
    test('amazon', async ({ page }) => {
        await page.goto('https://www.amazon.com/');
    });
    test('ebay', async ({ page }) => {
        await page.goto('https://www.ebay.com/');
    });
});