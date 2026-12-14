// Mike's check for "an empty tip box means no tip" (plan 2026-12-14-empty-tip-means-no-tip).
// Same approach as page.test.mjs: the page's own module script runs against a
// stand-in DOM. Unlike that file, the stand-in Tip box here carries a
// `validity.badInput` flag, as a real <input type="number"> does, so the
// "browser could not read it" case (AC-7) can be told apart from a truly empty box.
// What this does NOT prove: what a real browser hands the page for "e", "-",
// "2,5" (Chrome vs Safari), or real form-state restore on reload / Back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { split } from './split.js';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]
  .replace(`'./split.js'`, `'${new URL('./split.js', import.meta.url).href}'`);
const dir = mkdtempSync(join(tmpdir(), 'tip-split-empty-tip-'));
const scriptFile = join(dir, 'page.mjs');
writeFileSync(scriptFile, script);

const attrValue = (id) => html.match(new RegExp(`<input id="${id}"[^>]*value="([^"]*)"`))[1];

let loads = 0;
// `start` overrides an input's value before the script first runs (AC-5: a restored, emptied form).
async function openPage(start = {}) {
  const listeners = {};
  const el = (id, props) => ({
    id, ...props,
    addEventListener(type, fn) { (listeners[`${id}:${type}`] ||= []).push(fn); },
  });
  const field = (id) => el(id, { value: start[id] ?? attrValue(id), validity: { badInput: false } });
  const els = {
    total: field('total'),
    people: field('people'),
    tip: field('tip'),
    round: el('round', { checked: false }),
    result: el('result', { innerHTML: '' }),
  };
  const doc = { getElementById: (id) => els[id] ?? null };
  globalThis.document = doc;
  await import(`${pathToFileURL(scriptFile).href}?load=${++loads}`);
  const fire = (id, type) => (globalThis.document = doc, listeners[`${id}:${type}`] || []).forEach((fn) => fn({ type }));
  return {
    card: () => els.result.innerHTML,
    value: (id) => els[id].value,
    type(id, value) { els[id].value = value; els[id].validity = { badInput: false }; fire(id, 'input'); },
    // What a real number box does with unreadable text: value '' and badInput true.
    typeUnreadable(id) { els[id].value = ''; els[id].validity = { badInput: true }; fire(id, 'input'); },
    click() { els.round.checked = !els.round.checked; fire('round', 'input'); fire('round', 'change'); },
  };
}

const card = (each, tip, total) =>
  `<div>Each person pays</div><div class="big">${each}</div><div>Tip ${tip} · Total ${total}</div>`;
const rounded = (each, tip, total, line) => `${card(each, tip, total)}<div>${line}</div>`;
const errorCard = (msg) => `<div class="error">${msg}</div>`;

test('AC-1: emptying Tip on the opening page shows 46.60 / Tip 0.00 · Total 186.40, no error', async () => {
  const p = await openPage();
  p.type('tip', '');
  assert.equal(p.card(), card('46.60', '0.00', '186.40'));
  assert.doesNotMatch(p.card(), /error/);
});

test('AC-2: emptying Tip with round-up on shows 47 / Tip 1.60 · Total 188.00', async () => {
  for (const order of ['click-then-empty', 'empty-then-click']) {
    const p = await openPage();
    if (order === 'click-then-empty') { p.click(); p.type('tip', ''); } else { p.type('tip', ''); p.click(); }
    assert.equal(p.card(), rounded('47', '1.60', '188.00', 'Rounding up adds 1.60 to the tip'), order);
  }
});

test('AC-3: empty Tip gives exactly the Tip "0" card, off and on, across many bills', async () => {
  // The plan's named examples.
  const named = [
    ['186.40', '4', false, card('46.60', '0.00', '186.40')],
    ['100', '4', false, card('25.00', '0.00', '100.00')],
    ['100', '4', true, rounded('25', '0.00', '100.00', 'Already whole, so rounding up adds nothing')],
    ['90.01', '3', true, rounded('31', '2.99', '93.00', 'Rounding up adds 2.99 to the tip')],
  ];
  for (const [total, people, on, expected] of named) {
    const p = await openPage();
    if (on) p.click();
    p.type('total', total); p.type('people', people); p.type('tip', '');
    assert.equal(p.card(), expected, `${total}/${people} ${on ? 'on' : 'off'}`);
  }
  // A sweep, including error-producing bills and people: empty must equal "0" every time.
  const empty = await openPage(), zero = await openPage();
  let compared = 0;
  for (const on of [false, true]) {
    if (on) { empty.click(); zero.click(); }
    for (const total of ['0.01', '1', '10', '33.33', '99.99', '186.40', '1000', '12345.67', '', '0', '-5']) {
      for (const people of ['1', '2', '3', '7', '10', '', '0']) {
        for (const p of [empty, zero]) { p.type('total', total); p.type('people', people); }
        empty.type('tip', ''); zero.type('tip', '0');
        assert.equal(empty.card(), zero.card(), `${total}/${people} ${on ? 'on' : 'off'}`);
        compared++;
      }
    }
  }
  assert.equal(compared, 154);
});

test('AC-4: from empty Tip, typing 15 updates the card at once', async () => {
  const p = await openPage();
  p.type('tip', '');
  assert.equal(p.card(), card('46.60', '0.00', '186.40'));
  p.type('tip', '1'); // a real keyboard passes through "1" on the way to "15"
  assert.equal(p.card(), card('47.07', '1.86', '188.26'));
  p.type('tip', '15');
  assert.equal(p.card(), card('53.59', '27.96', '214.36'));
});

test('AC-5: a page that opens with Tip already empty draws the no-tip card first', async () => {
  const p = await openPage({ tip: '' });
  assert.equal(p.card(), card('46.60', '0.00', '186.40'));
  const q = await openPage({ tip: '', total: '100', people: '4' });
  assert.equal(q.card(), card('25.00', '0.00', '100.00'));
});

test('AC-6: Tip "-1" still shows "tip cannot be negative", off and on', async () => {
  const off = await openPage();
  off.type('tip', '-1');
  assert.equal(off.card(), errorCard('tip cannot be negative'));
  const on = await openPage();
  on.click(); on.type('tip', '-1');
  assert.equal(on.card(), errorCard('tip cannot be negative'));
});

test('AC-7: unreadable Tip text (value "" + badInput) shows the error, not no-tip figures', async () => {
  for (const on of [false, true]) {
    const p = await openPage();
    if (on) p.click();
    p.typeUnreadable('tip');
    assert.equal(p.card(), errorCard('tip cannot be negative'), on ? 'on' : 'off');
  }
  // And it recovers once the box is truly emptied (badInput clears).
  const p = await openPage();
  p.typeUnreadable('tip');
  p.type('tip', '');
  assert.equal(p.card(), card('46.60', '0.00', '186.40'));
});

test('AC-7 (stand-in): text a stand-in hands over as-is is never silently zero', async () => {
  // Some engines hand the raw text over instead of '' + badInput; none of it may become 0.
  for (const raw of [' ', 'e', '-', 'abc', '١٢']) {
    const p = await openPage();
    p.type('tip', raw);
    assert.equal(p.card(), errorCard('tip cannot be negative'), JSON.stringify(raw));
  }
});

test('AC-8: an empty Bill total or People still shows its error, off and on', async () => {
  for (const [id, msg] of [['total', 'total must be more than zero'], ['people', 'people must be a whole number, at least 1']]) {
    for (const on of [false, true]) {
      const p = await openPage();
      if (on) p.click();
      p.type(id, '');
      assert.equal(p.card(), errorCard(msg), `${id} ${on ? 'on' : 'off'}`);
      // ...also when Tip is empty at the same time: the tip fix must not mask them.
      p.type('tip', '');
      assert.equal(p.card(), errorCard(msg), `${id} + empty tip ${on ? 'on' : 'off'}`);
    }
  }
});

test('AC-9: the page never writes into the emptied Tip box', async () => {
  const p = await openPage();
  p.type('tip', '');
  assert.equal(p.value('tip'), '');
  p.click(); p.click();
  p.type('total', '100'); p.type('people', '3');
  assert.equal(p.value('tip'), '');
  assert.doesNotMatch(script, /\$\('tip'\)\.value\s*=|tip\.value\s*=[^=]/, 'script assigns to the Tip box');
});

test('MUST NOT CHANGE: opening card, and split() still refuses NaN when called directly', async () => {
  const p = await openPage();
  assert.equal(p.card(), card('52.19', '22.37', '208.77'));
  p.click();
  assert.equal(p.card(), rounded('53', '25.60', '212.00', 'Rounding up adds 3.23 to the tip'));
  assert.throws(() => split(100, 2, NaN), /tip cannot be negative/);
});
