import { test, expect } from '@playwright/test';
// การทดสอบ API Method Post
test("Create Users", async ({ request }) => {
  //   // การส่ง API แบบ post และเก็บใส่ตัวแปร response
  const response = await request.post("https://dummyjson.com/users/add", {
    data: { firstName: "John", lastName: "Doe" },
    headers: { "Content-Type": "application/json" },
  });
  expect(response.status()).toBe(201);
  // การเก็บค่า ID User ที่เพิ่งสร้างขึ้น
  var res = await response.json();
  console.log(res);
});