// Mike's page-level check for index.html, without a browser.
// It runs the page's own module script against a tiny stand-in for the DOM
// (five elements, their values, their event listeners) and reads back the HTML
// the script writes into the result card.
// What this proves: the strings the page renders, and that the right events
// re-render. What it does NOT prove: layout, sizes, wrapping, colours, that a
// real browser fires these events, or how a real browser restores form state.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]
  .replace(`'./split.js'`, `'${new URL('./split.js', import.meta.url).href}'`);
const dir = mkdtempSync(join(tmpdir(), 'tip-split-page-'));
const scriptFile = join(dir, 'page.mjs');
writeFileSync(scriptFile, script);

// Read each input's starting state from the HTML itself, not from this test.
const attrValue = (id) => html.match(new RegExp(`<input id="${id}"[^>]*value="([^"]*)"`))[1];
const roundTag = html.match(/<input id="round"[^>]*>/)?.[0];

let loads = 0;
async function openPage() {
  const listeners = {};
  const el = (id, props) => ({
    id, ...props,
    addEventListener(type, fn) { (listeners[`${id}:${type}`] ||= []).push(fn); },
  });
  const els = {
    total: el('total', { value: attrValue('total') }),
    people: el('people', { value: attrValue('people') }),
    tip: el('tip', { value: attrValue('tip') }),
    round: el('round', { checked: /\schecked(\s|=|>)/.test(roundTag) }),
    result: el('result', { innerHTML: '' }),
  };
  // Each page gets its own document; it is put back before every event, so two open pages never share one.
  const doc = { getElementById: (id) => els[id] ?? null };
  globalThis.document = doc;
  await import(`${pathToFileURL(scriptFile).href}?load=${++loads}`);
  const fire = (id, type) => (globalThis.document = doc, listeners[`${id}:${type}`] || []).forEach((fn) => fn({ type }));
  return {
    card: () => els.result.innerHTML,
    type(id, value) { els[id].value = value; fire(id, 'input'); },
    // A real click flips checked, then fires input and change.
    click() { els.round.checked = !els.round.checked; fire('round', 'input'); fire('round', 'change'); },
  };
}

// Today's card, as the plan's MUST NOT CHANGE fixes it.
const todayCard = (each, tip, total) =>
  `<div>Each person pays</div><div class="big">${each}</div><div>Tip ${tip} · Total ${total}</div>`;
const roundedCard = (each, tip, total, line) => `${todayCard(each, tip, total)}<div>${line}</div>`;
const errorCard = (msg) => `<div class="error">${msg}</div>`;

test('criterion 1: the checkbox sits between the Tip % input and the result card, unticked', () => {
  assert.ok(roundTag, 'no <input id="round">');
  assert.match(roundTag, /type="checkbox"/);
  assert.doesNotMatch(roundTag, /\schecked/);
  const tipAt = html.indexOf('<input id="tip"'), roundAt = html.indexOf('<input id="round"'), cardAt = html.indexOf('id="result"');
  assert.ok(tipAt < roundAt && roundAt < cardAt, 'checkbox is not between the tip input and the card');
  assert.match(html, /<label class="check"><input id="round"[^>]*>\s*Round up to whole numbers<\/label>/);
});

test('criterion 2: switch off on load shows exactly today\'s card', async () => {
  const p = await openPage();
  assert.equal(p.card(), todayCard('52.19', '22.37', '208.77'));
});

test('criteria 3, 4, 7: toggling and editing re-render at once', async () => {
  const p = await openPage();
  p.click();
  assert.equal(p.card(), roundedCard('53', '25.60', '212.00', 'Rounding up adds 3.23 to the tip'));
  p.type('people', '3'); // still on: 208.77 / 3 = 69.59 → 70
  assert.equal(p.card(), roundedCard('70', '23.60', '210.00', 'Rounding up adds 1.23 to the tip'));
  p.type('total', '100'); p.type('people', '4'); p.type('tip', '20');
  assert.equal(p.card(), roundedCard('30', '20.00', '120.00', 'Already whole, so rounding up adds nothing'));
  p.click(); // off again: back to today's card for the same inputs
  assert.equal(p.card(), todayCard('30.00', '20.00', '120.00'));
});

test('criteria 6, 8, 9 on the page', async () => {
  const p = await openPage();
  p.click();
  p.type('total', '90.01'); p.type('people', '3'); p.type('tip', '0');
  assert.equal(p.card(), roundedCard('31', '2.99', '93.00', 'Rounding up adds 2.99 to the tip'));
  p.type('total', '10');
  assert.equal(p.card(), roundedCard('4', '2.00', '12.00', 'Rounding up adds 2.00 to the tip'));
  p.type('total', '99.99'); p.type('people', '1');
  assert.equal(p.card(), roundedCard('100', '0.01', '100.00', 'Rounding up adds 0.01 to the tip'));
});

test('criterion 10: switch on with bad or empty inputs shows today\'s error messages', async () => {
  const cases = [
    ['total', '', 'total must be more than zero'],
    ['total', '0', 'total must be more than zero'],
    ['total', '-5', 'total must be more than zero'],
    ['people', '', 'people must be a whole number, at least 1'],
    ['people', '0', 'people must be a whole number, at least 1'],
    ['tip', '', 'tip cannot be negative'],
    ['tip', '-1', 'tip cannot be negative'],
  ];
  for (const [id, value, msg] of cases) {
    const off = await openPage();
    off.type(id, value);
    const on = await openPage();
    on.click();
    on.type(id, value);
    assert.equal(off.card(), errorCard(msg), `off, ${id}="${value}"`);
    assert.equal(on.card(), off.card(), `on, ${id}="${value}"`);
  }
  // Recovers once the input is fixed, still switched on.
  const p = await openPage();
  p.click(); p.type('total', ''); p.type('total', '186.40');
  assert.equal(p.card(), roundedCard('53', '25.60', '212.00', 'Rounding up adds 3.23 to the tip'));
});

test('clicking twice, or many times, lands back on the same card', async () => {
  const p = await openPage();
  const start = p.card();
  p.click(); const on = p.card();
  p.click(); assert.equal(p.card(), start);
  p.click(); assert.equal(p.card(), on);
  for (let i = 0; i < 9; i++) p.click();
  assert.equal(p.card(), start);
});
