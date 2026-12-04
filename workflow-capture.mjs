import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const server = await preview({
  preview: { host: '127.0.0.1', port: 0 },
  logLevel: 'error',
});
const base = server.resolvedUrls.local.at(0);
assert(base);
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const out = 'screenshots/booking';
  await mkdir(out, { recursive: true });
  const matrix = [],
    panels = [];
  const names = {
    coss: 'coss UI',
    align: 'AlignUI',
    daisy: 'daisyUI',
    hero: 'HeroUI',
    ant: 'Ant Design',
  };
  for (const kit of ['coss', 'align', 'daisy', 'hero', 'ant']) {
    const p = await browser.newPage({
      viewport: { width: 1240, height: 760 },
      deviceScaleFactor: 2,
      colorScheme: 'light',
      reducedMotion: 'reduce',
      locale: 'en-US',
    });
    p.setDefaultTimeout(4500);
    await p.clock.setFixedTime(new Date('2026-11-13T12:00:00Z'));
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.route(/^https?:/, (r) =>
      new URL(r.request().url()).origin === new URL(base).origin
        ? r.continue()
        : r.abort(),
    );
    const btn = (name) => p.getByRole('button', { name, exact: true }),
      box = (name) => p.getByRole('checkbox', { name, exact: true });
    const choose = async (label, value) => {
      const elem =
        kit === 'hero'
          ? p.getByRole('button', { name: new RegExp(`${label}$`) })
          : p.getByRole('combobox', { name: label, exact: true });
      if (kit === 'daisy') return elem.selectOption(value);
      await elem.click();
      if (kit === 'ant')
        await p
          .locator('.ant-select-item-option-content')
          .getByText(value, { exact: true })
          .or(
            p
              .locator('.ant-select-item-option-content')
              .filter({ hasText: new RegExp(`^${value}$`) }),
          )
          .first()
          .click();
      else await p.getByRole('option', { name: value, exact: true }).click();
      await p.getByRole('listbox').waitFor({ state: 'hidden' });
    };
    const sample = async () => {
      const review = btn('Review change');
      await review.focus();
      await p.keyboard.press('Tab');
      await p.keyboard.press('Shift+Tab');
      // Move keyboard focus directly after setting keyboard modality; ignore focus on unrelated controls.
      await review.focus();
      assert(await review.evaluate((e) => e.matches(':focus-visible')));
      return review.evaluate((el) => {
        const style = getComputedStyle(el);
        const row = document.querySelector('[data-record="142"]');
        const cell = row?.querySelector('td,th');
        if (!row || !cell) throw Error('Missing sample row');
        return {
          button: style.backgroundColor,
          row: [
            getComputedStyle(row).backgroundColor,
            getComputedStyle(cell).backgroundColor,
          ],
          focus: [
            style.outlineStyle,
            style.outlineWidth,
            style.outlineColor,
            style.boxShadow,
          ],
        };
      });
    };
    try {
      await p.goto(`${base}?kit=${kit}`);
      await btn('Review change').waitFor();
      await p.evaluate(() => document.fonts.ready);
      const pageNav = (direction) =>
        kit === 'ant'
          ? p.locator(
              `.ant-pagination-${direction === 'Next' ? 'next' : 'prev'} button`,
            )
          : btn(direction);
      await pageNav('Next').click();
      assert(await btn('Open booking 138').isVisible());
      await pageNav('Previous').click();
      await btn('Reverse booking order').click();
      assert(await btn('Open booking 137').isVisible());
      await btn('Reverse booking order').click();
      await p.getByLabel('Find a guest').fill('not a guest');
      await btn('Clear filters').click();
      await choose('Status', 'Moved');
      await btn('Clear filters').click();
      await p.getByLabel('Find a guest').fill('Nora');
      assert.equal(await p.locator('[data-record]').count(), 1);
      await p.getByLabel('Find a guest').fill('');
      await box('F08').press('Space');
      assert(await box('F08').isChecked());
      assert(await box('F09').isDisabled());
      await btn('Review change').click();
      await p.getByText(/Only 1 seat left/).waitFor();
      assert.equal(await p.getByRole('dialog').count(), 0);
      await p.mouse.move(0, 0);
      await p.screenshot({
        path: `${out}/${kit}-unavailable.png`,
        animations: 'disabled',
      });
      const form = await p.locator('.edit-body .fields').boundingBox(),
        notice = await p.locator('.feedback').boundingBox();
      assert(form && notice);
      const crop = await p.screenshot({
        clip: {
          x: form.x,
          y: form.y,
          width: form.width,
          height: notice.y + notice.height - form.y,
        },
      });
      panels.push(
        `<section><h2>${names[kit]}</h2><img alt="" src="data:image/png;base64,${crop.toString('base64')}"></section>`,
      );
      // Measure settled styles, not a frame halfway through a focus/brand transition.
      const motion = await p.addStyleTag({
        content:
          '.review button,[data-record],[data-record] td,[data-record] th{transition:none!important;animation:none!important}',
      });
      const before = await sample();
      await btn('Try Matinee green').click();
      const after = await sample();
      assert.notEqual(
        before.button,
        after.button,
        `${kit}: brand did not change primary button`,
      );
      matrix.push({ kit, before, after });
      await btn('Restore library color').click();
      await motion.evaluate((el) => el.remove());
      // Exercise the picker as well as the operating-system date input fallback.
      const date = p.getByLabel('New date', { exact: true }).first();
      if (kit === 'align' || kit === 'daisy') {
        await date.fill('2026-11-15');
        await date.fill('2026-11-14');
      } else {
        for (const day of [15, 14]) {
          await date.click();
          const name = new RegExp(`November ${day}|${day} November`, 'i');
          const option =
            kit === 'ant'
              ? p.locator(`td[title="2026-11-${day}"]`)
              : p
                  .getByRole('button', { name })
                  .or(p.getByRole('gridcell', { name }))
                  .last();
          await option.waitFor();
          if (day === 15)
            await p.screenshot({
              path: `${out}/${kit}-calendar.png`,
              animations: 'disabled',
            });
          await option.click();
        }
      }
      await choose('Screening', '19:00');
      await p.getByText('4 available · 0 selected').waitFor();
      await btn('Review change').click();
      await p
        .getByText('Select 2 available seats before continuing.')
        .waitFor();
      await box('F08').press('Space');
      await box('F09').press('Space');
      await btn('Review change').click();
      const modal = p.getByRole('dialog');
      await modal.waitFor();
      await p.keyboard.press('Escape');
      await modal.waitFor({ state: 'hidden' });
      await p.waitForFunction(
        () => document.activeElement?.textContent.trim() === 'Review change',
      );
      assert(
        !(await p.locator('[data-record="142"]').innerText()).includes('Moved'),
      );
      await btn('Review change').click();
      await (kit === 'daisy' ? modal.locator('.modal-box') : modal).screenshot({
        path: `${out}/${kit}-confirm.png`,
        animations: 'disabled',
      });
      await btn('Confirm move').click();
      await p.getByText('Booking #142 moved to Sat 14 Nov, 19:00.').waitFor();
      assert(
        (await p.locator('[data-record="142"]').innerText()).includes('Moved'),
      );
      await choose('Status', 'Moved');
      assert.equal(await p.locator('[data-record]').count(), 1);
      await p.setViewportSize({ width: 390, height: 844 });
      await p.waitForFunction(
        () => document.documentElement.scrollWidth <= innerWidth,
      );
      assert.deepEqual(errors, []);
      console.log(`${kit}: passed`);
    } catch (err) {
      console.error(
        kit,
        errors,
        (await p.locator('body').ariaSnapshot()).slice(-2900),
      );
      throw err;
    } finally {
      await p.close();
    }
  }
  const sheet = await browser.newPage({
    viewport: { width: 1140, height: 900 },
    deviceScaleFactor: 2,
  });
  await sheet.setContent(
    `<style>*{box-sizing:border-box}body{margin:0;font:16px system-ui;color:#252932;background:#eff0f2}main{padding:20px;display:grid;grid-template-columns:1fr 1fr;gap:16px}section,header{background:white;border-radius:10px;padding:18px}h1{font:650 42px/1.04 system-ui;letter-spacing:-2px;margin:20px 0 10px}h2{margin:0 0 10px;font:650 19px system-ui}img{display:block;width:100%}header{background:#282a35;color:white;align-content:center}header p{max-width:34ch;line-height:1.5}</style><main><header><h1>Two tickets.<br>One seat left.</h1><p>Same Saturday screening, same failed change. Five libraries render the date, screening, seats and error.</p></header>${panels.join('')}</main>`,
  );
  await sheet.locator('main').screenshot({ path: `${out}/comparison.png` });
  await sheet.close();
  await writeFile(
    `${out}/brand-test.json`,
    JSON.stringify(matrix, null, 2) + '\n',
  );
} finally {
  await browser?.close();
  await server.close();
}
