import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

// Ship the actual browser pixels, not recreations of the five kits.
const kits = {coss:'coss UI', align:'AlignUI', daisy:'daisyUI', hero:'HeroUI', ant:'Ant Design'};
const server = await preview({preview:{host:'127.0.0.1',port:0},logLevel:'error'});
let browser;
try {
  const base = server.resolvedUrls.local.at(0);
  assert(base, 'No loopback preview URL');
  browser = await chromium.launch({channel:'chrome', headless:true});
  const page = await browser.newPage({viewport:{width:1120,height:760},deviceScaleFactor:2,colorScheme:'light',reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:/,route=>new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
  await mkdir('screenshots',{recursive:true});
  const rows = [];
  for (const [id,name] of Object.entries(kits)) {
    await page.goto(`${base}?kit=${id}&view=inbox`);
    const btn = text=>page.getByRole('button',{name:text,exact:true});
    const subject = page.getByRole('heading',{name:'Two seats, one barcode'});
    await subject.waitFor(); await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('select').inputValue(),id);
    const resolve = btn('Resolve ticket');
    const bg = await resolve.evaluate(el=>getComputedStyle(el).backgroundColor);
    assert(!['rgba(0, 0, 0, 0)','transparent'].includes(bg),`${name}: missing filled button styling`);
    await page.screenshot({path:`screenshots/${id}.png`,animations:'disabled'});
    const crop = async sel=>{
      const target = page.locator(sel); const rect = await target.boundingBox(); assert(rect);
      const data = await target.screenshot({animations:'disabled'});
      return `<img alt="" width="${rect.width}" src="data:image/png;base64,${data.toString('base64')}">`;
    };
    rows.push(`<section><strong>${name}</strong><div>${await crop('.meta')}</div><div>${await crop('.actions')}</div></section>`);
    await btn('Assign to Maya').click(); await page.getByText('Maya Chen',{exact:true}).waitFor();
    await resolve.click(); await btn('Reopen ticket').click(); await resolve.waitFor();
    await btn('Urgent only').click(); assert.equal(await page.locator('.row').count(),2);
    await page.getByRole('button',{name:/Caption device pickup/}).click(); await page.getByRole('heading',{name:'Caption device pickup'}).waitFor();
    await page.setViewportSize({width:390,height:844}); assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${name}: mobile overflow`);
    await page.setViewportSize({width:1120,height:760});
    console.log(`${name}: captured; assign, resolve, reopen, filter, select and mobile width passed`);
  }
  assert.deepEqual(errors,[]);
  await page.goto('about:blank');
  await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;background:#f4f4f5;color:#202125;font:18px -apple-system,BlinkMacSystemFont,sans-serif}main{padding:38px;width:960px}h1{margin:0 0 6px;font-size:39px;letter-spacing:-1.8px}p{margin:0 0 24px;color:#545963}section,header{display:grid;grid-template-columns:160px 1fr 305px;align-items:center;gap:12px;padding:14px 18px}header{font-size:15px;color:#575d67}section{background:white;border-top:1px solid #dedfe3;min-height:75px}section div{overflow:hidden}img{display:block;max-width:none}</style><main><h1>One ticket, five UI libraries</h1><p>Matinee box office · Ticket #142 · Light mode</p><header><span>Library</span><span>Ticket status</span><span>Agent actions</span></header>${rows.join('')}</main>`);
  await page.locator('main').screenshot({path:'screenshots/comparison.png'});
} finally { await browser?.close(); await server.close(); }
