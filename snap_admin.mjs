import { chromium } from 'playwright-core';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file:///C:/Users/IT/Desktop/Alonso-Website/admin.html');
await page.waitForTimeout(1500);
await page.screenshot({ path: 'screenshoot/admin_open.png', fullPage: true });
console.log('saved');
await browser.close();
