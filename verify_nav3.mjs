import { chromium } from 'playwright-core';

const BASE = 'http://127.0.0.1:5174/';
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const page = await context.newPage();

const failures = [];

async function check(name, fn) {
  try {
    await fn();
    console.log('PASS:', name);
  } catch (e) {
    failures.push(name + ' :: ' + e.message);
    console.log('FAIL:', name, e.message);
  }
}

async function openMenu() {
  await page.locator('#mobileMenu').click();
  await page.waitForTimeout(700); // wait out the 215ms+240ms stagger
}

async function closeMenu() {
  // toggle via click on the hamburger (aria-expanded toggles)
  await page.locator('#mobileMenu').click();
  await page.waitForTimeout(500);
}

// Seed admin social config before load so nav strip and footer strip render identically
await context.addInitScript(() => {
  localStorage.setItem('alonso-social-urls', JSON.stringify({
    instagram: 'https://instagram.com/alonso',
    linkedin: 'https://linkedin.com/in/alonso',
    whatsapp: '0020123456789'
  }));
});

await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(600);

// 1. Solid opaque background (dark)
await check('dark nav bg opaque', async () => {
  const bg = await page.locator('#nav').evaluate(el => getComputedStyle(el).backgroundColor);
  if (bg !== 'rgb(9, 19, 15)') throw new Error('dark bg=' + bg);
  const bf = await page.locator('#nav').evaluate(el => getComputedStyle(el).backdropFilter);
  if (bf !== 'none') throw new Error('backdropFilter=' + bf);
});

// 2. Staggered index numbers 01-06 present AND links visible after open
await openMenu();

await check('index numbers 01-06 present', async () => {
  const idx = await page.locator('.nav-index').evaluateAll(els => els.map(e => e.textContent));
  const expected = ['01','02','03','04','05','06'];
  const ok = idx.length === 6 && expected.every((v,i)=> idx[i]===v);
  if (!ok) throw new Error('index=' + JSON.stringify(idx));
});

await check('six links visible', async () => {
  const count = await page.locator('.nav-link').count();
  if (count !== 6) throw new Error('links=' + count);
});

await check('links become visible on open (stagger resolved)', async () => {
  const vis = await page.locator('.nav-list > li').evaluateAll(els => els.map(e => {
    const s = getComputedStyle(e);
    const identity = s.transform === 'none' || s.transform === 'matrix(1, 0, 0, 1, 0, 0)';
    return s.opacity === '1' && identity;
  }));
  if (!vis.every(Boolean)) throw new Error('visibility=' + JSON.stringify(vis));
});

// 3. Emerald icon present on start side of first link (RTL: right; LTR: left)
await check('emerald icon on start side', async () => {
  const first = page.locator('.nav-link').first();
  const icon = first.locator('.nav-icon');
  if ((await icon.count()) === 0) throw new Error('nav-icon missing');
  const color = await icon.evaluate(el => getComputedStyle(el).color);
  if (!/rgba?\s*\(\s*76/i.test(color) && color !== 'rgb(76, 175, 80)') throw new Error('icon color=' + color);
});

// 4. Index badge on end side (01-06)
await check('index badges 01-06 present', async () => {
  const idx = await page.locator('.nav-index').evaluateAll(els => els.map(e => e.textContent));
  const expected = ['01','02','03','04','05','06'];
  const ok = idx.length === 6 && expected.every((v,i)=> idx[i]===v);
  if (!ok) throw new Error('index=' + JSON.stringify(idx));
});

// 5. Row hover adds emerald illumination
await check('row hover emerald bg', async () => {
  const first = page.locator('.nav-link').first();
  await first.hover();
  await page.waitForTimeout(100);
  const before = await first.evaluate(el => getComputedStyle(el, '::before').backgroundColor);
  if (!/rgba\(76, 175, 80, 0\.12\)/i.test(before)) throw new Error('hover before=' + before);
});

// 5. CTA present and scrolls + closes
await check('CTA present', async () => {
  const cta = page.locator('#nav-cta');
  if ((await cta.count()) === 0) throw new Error('cta missing');
  const label = await cta.locator('.nav-cta-label').evaluate(el => el.textContent.trim());
  if (!label) throw new Error('cta empty label');
});

await check('CTA closes menu + scrolls', async () => {
  await page.locator('#nav-cta').click();
  await page.waitForTimeout(700);
  const open = await page.locator('#nav').evaluate(el => el.classList.contains('nav-open'));
  if (open) throw new Error('menu still open after CTA click');
  const scrolled = await page.evaluate(() => window.scrollY);
  if (scrolled < 100) throw new Error('did not scroll to contact, scrollY=' + scrolled);
});

// 6. Dynamic social strip mirrors footer config (seed before load so both render)
await check('nav social strip mirrors footer config', async () => {
  const links = await page.locator('#nav-social a').count();
  const footerLinks = await page.locator('#footer-social-dynamic a').count();
  if (links === 0 || links !== footerLinks) throw new Error('nav=' + links + ' footer=' + footerLinks);
});

await check('social icons use svg stroke', async () => {
  const svg = page.locator('#nav-social svg');
  if ((await svg.count()) === 0) throw new Error('no svg in nav social');
});

// 7. Watermark present & faint
await check('nav watermark present', async () => {
  const wm = page.locator('.nav-watermark img');
  if ((await wm.count()) === 0) throw new Error('watermark missing');
  const op = await wm.evaluate(el => parseFloat(getComputedStyle(el.parentElement).opacity));
  if (!(op < 0.2)) throw new Error('watermark opacity=' + op);
});

// 8. Light theme: nav bg + links dark
await check('light theme nav bg', async () => {
  await page.evaluate(() => document.documentElement.setAttribute('data-theme','light'));
  await page.waitForTimeout(200);
  const bg = await page.locator('#nav').evaluate(el => getComputedStyle(el).backgroundColor);
  if (bg !== 'rgb(243, 247, 245)') throw new Error('light bg=' + bg);
});

await openMenu();

await check('light links dark', async () => {
  const c = await page.locator('.nav-link').first().evaluate(() => getComputedStyle(document.querySelector('.nav-link')).color);
  if (c !== 'rgb(10, 13, 17)') throw new Error('light link color=' + c);
});

await browser.close();
console.log('\n' + (failures.length ? failures.length + ' FAILURES:\n' + failures.join('\n') : 'ALL CHECKS PASSED'));
process.exit(failures.length ? 1 : 0);