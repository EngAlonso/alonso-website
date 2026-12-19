import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

// Capture console errors
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(err.message));

async function testViewport(name, width, height) {
  console.log(`\n===== ${name} (${width}x${height}) =====`);
  await page.setViewportSize({ width, height });
  await page.goto('http://localhost:5173/index.html', { waitUntil: 'networkidle' });

  // Wait for init to attach listeners
  await page.waitForTimeout(1000);

  const themeBtn = await page.$('#themeToggle');
  const langBtn = await page.$('#langToggle');
  const hamburger = await page.$('#mobileMenu');
  const nav = await page.$('#nav');

  console.log('themeToggle present:', !!themeBtn);
  console.log('langToggle present:', !!langBtn);
  console.log('mobileMenu present:', !!hamburger);
  console.log('nav present:', !!nav);

  // Test theme toggle
  const themeBefore = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await themeBtn.click();
  await page.waitForTimeout(300);
  const themeAfter = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  console.log('Theme toggle: before=' + themeBefore + ' after=' + themeAfter + ' (changed:' + (themeBefore !== themeAfter) + ')');

  // Test lang toggle
  const langBefore = await page.evaluate(() => document.documentElement.getAttribute('dir'));
  await langBtn.click();
  await page.waitForTimeout(300);
  const langAfter = await page.evaluate(() => document.documentElement.getAttribute('dir'));
  const langLabel = await page.evaluate(() => document.querySelector('#langToggle .lang-label')?.textContent);
  console.log('Lang toggle: dir before=' + langBefore + ' after=' + langAfter + ' label=' + langLabel);

  // Test hamburger opens nav (skip on desktop where hamburger is hidden)
  const hamburgerVisible = await hamburger.isVisible();
  if (hamburgerVisible) {
    const navOpenBefore = await page.evaluate(() => document.querySelector('#nav')?.classList.contains('nav-open'));
    await hamburger.click();
    await page.waitForTimeout(400);
    const navOpenAfter = await page.evaluate(() => document.querySelector('#nav')?.classList.contains('nav-open'));
    console.log('Hamburger: nav-open before=' + navOpenBefore + ' after=' + navOpenAfter);

    // Test hamburger closes nav
    await hamburger.click();
    await page.waitForTimeout(400);
    const navOpenClosed = await page.evaluate(() => document.querySelector('#nav')?.classList.contains('nav-open'));
    console.log('Hamburger close: nav-open=' + navOpenClosed);
  } else {
    console.log('Hamburger not visible (desktop hidden) - skipping click test');
  }
}

await testViewport('Desktop', 1200, 800);
await testViewport('Mobile', 375, 667);

console.log('\n===== CONSOLE ERRORS =====');
if (errors.length === 0) {
  console.log('No console errors!');
} else {
  errors.forEach((e, i) => console.log(i + 1 + ':', e));
}

await browser.close();
console.log('\nDone.');
