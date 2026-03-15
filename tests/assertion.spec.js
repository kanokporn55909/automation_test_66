import { test, expect } from '@playwright/test';

// 2. create a test
test('facebook page', async ({ page }) => {
  // 3. navigate to facebook page
  await page.goto('https://www.readawrite.com/');
  await expect(page.getByRole('link', { name: 'Love Novels' })).toBeVisible();
  await expect(page).toHaveScreenshot("readAwrite รี้ดอะไร้ต์ | นิยาย นิยายออนไลน์ แหล่งกบดานใหม่ สำหรับผู้ที่รักการอ่านและเขียน");
});