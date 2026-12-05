import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { open, sleep } from './browser.mjs';

const NAMES = ['Matcha Ritual', 'Caramel Cloud', 'Strawberry Crush', 'Tropical Escape', 'Berry Dream', 'Midnight Mocha'];
const TITLE = `document.querySelector('#panel header small').textContent`;
const thumb = i => page.run(`document.querySelectorAll('#thumbs button')[${i}].click()`);

let page;
before(async () => { page = await open(fileURLToPath(new URL('..', import.meta.url))); });
after(async () => { await page.close(); });

test('every drink can be opened', async () => {
  await page.load();
  for (let i = 1; i < NAMES.length; i++) {
    await thumb(i);
    await page.until(`${TITLE} === '${NAMES[i]}'`);
    await sleep(900);
  }
  assert.equal(await page.run(`[...document.images].filter(x => x.complete && !x.naturalWidth).length`), 0);
});

test('adding to the bag shows the drink and its price', async () => {
  await page.load();
  await page.run(`document.querySelector('#panel .add').click()`);
  assert.equal(await page.run(`document.querySelector('#bagList h3').textContent`), 'Matcha Ritual × 1');
  assert.equal(await page.run(`document.querySelector('#bagTotal').textContent`), '₹135');
});

test('nothing scrolls sideways on a phone', async () => {
  await page.size(390, 844);
  await page.load();
  assert.equal(await page.run(`document.documentElement.scrollWidth - innerWidth`), 0);
  await page.size(1440, 900);
});

test('add to bag takes the drink shown on the panel, even mid-switch', async () => {
  await page.load();
  await thumb(1);
  await sleep(300);
  const shown = await page.run(TITLE);
  await page.run(`document.querySelector('#panel .add').click()`);
  assert.equal(await page.run(`document.querySelector('#bagList h3').textContent`), `${shown} × 1`);
});

test('the last drink chosen wins', async () => {
  await page.load();
  await thumb(2);
  await sleep(300);
  await thumb(4);
  await thumb(2);
  await sleep(3000);
  assert.equal(await page.run(TITLE), NAMES[2]);
});

test('arrow keys switch drinks only without Alt, Ctrl or Command', async () => {
  const press = extra => page.run(`dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, ${extra} })); 1`);
  await page.load();
  for (const key of ['altKey', 'ctrlKey', 'metaKey']) await press(`${key}: true`);
  await sleep(1500);
  assert.equal(await page.run(TITLE), NAMES[0]);
  await press('');
  await page.until(`${TITLE} === '${NAMES[5]}'`);
});

test('the bag is still there after a reload', async () => {
  await page.load();
  await page.run(`document.querySelector('#panel .add').click()`);
  await page.run(`document.querySelector('#panel .add').click()`);
  await page.load({ keepStorage: true });
  assert.equal(await page.run(`document.querySelector('#bagList h3').textContent`), 'Matcha Ritual × 2');
  assert.equal(await page.run(`document.querySelector('#bagTotal').textContent`), '₹270');
});

test('a damaged saved bag is ignored', async () => {
  await page.run(`localStorage.setItem('havesome-bag', '{not json')`);
  await page.load({ keepStorage: true });
  assert.equal(await page.run(`document.querySelector('#bagTotal').textContent`), '₹0');
});

test('only the drinks nearby are downloaded at first', async () => {
  await page.load();
  await sleep(1000);
  const asked = name => page.requests.includes(`/img/${name}.webp`);
  assert.ok(asked('sp-matcha-l') && asked('sp-caramel-l') && asked('sp-mocha-l'), 'current drink and neighbours');
  assert.ok(!asked('sp-mango-l'), 'a far drink waits its turn');
  await thumb(3);
  await page.until(`${TITLE} === '${NAMES[3]}'`);
  assert.ok(asked('sp-mango-l'));
});

test('no social link is shown until its address is filled in', async () => {
  await page.load();
  assert.equal(await page.run(`document.querySelector('#follow').offsetHeight`), 0);
  assert.equal(await page.run(`document.querySelectorAll('a[href*="instagram"], a[href*="tiktok"], a[href*="pinterest"]').length`), 0);
});

test('no script errors', () => {
  assert.deepEqual(page.errors, []);
});
