import { chromium } from 'playwright-core';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file:///C:/Users/IT/Desktop/Alonso-Website/admin.html');
await page.waitForTimeout(1200);
// Find all fixed/absolute elements with computed bg color
const els = await page.$$eval('*', nodes =>
  nodes.map(n => {
    const cs = getComputedStyle(n);
    const pos = cs.position;
    if (pos === 'fixed' || pos === 'sticky') {
      const r = n.getBoundingClientRect();
      return { tag: n.tagName, cls: n.className || '', id: n.id || '', pos, bg: cs.backgroundColor, top: r.top, left: r.left, w: r.width, h: r.height, z: cs.zIndex, visible: cs.visibility };
    }
    return null;
  }).filter(Boolean)
);
console.log(JSON.stringify(els, null, 2));
await browser.close();
