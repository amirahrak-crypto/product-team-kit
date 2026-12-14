// Pure bill-splitting logic, kept apart from the page so it can be tested.

/**
 * Split a bill between people, with a tip.
 * @param {number} total   bill before tip
 * @param {number} people  how many people pay
 * @param {number} tipPct  tip in percent, e.g. 12
 * @returns {{ tip: number, grand: number, perPerson: number }}
 */
export function split(total, people, tipPct) {
  if (!(total > 0)) throw new Error('total must be more than zero');
  if (!Number.isInteger(people) || people < 1) throw new Error('people must be a whole number, at least 1');
  if (!(tipPct >= 0)) throw new Error('tip cannot be negative');
  const tip = round2(total * tipPct / 100);
  const grand = round2(total + tip);
  return { tip, grand, perPerson: round2(grand / people) };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Split a bill so everyone pays a whole number, rounding each share up and
 * putting the extra onto the tip.
 * @param {number} total   bill before tip
 * @param {number} people  how many people pay
 * @param {number} tipPct  tip in percent, e.g. 12
 * @returns {{ tip: number, grand: number, perPerson: number, extra: number }}
 *   perPerson is a whole number; extra is what rounding added to the tip.
 */
export function roundUpShares(total, people, tipPct) {
  // Reuse split() so the inputs are refused with exactly the same errors.
  const base = split(total, people, tipPct);
  // Work in integer cents and decide the ceiling on the exact grand total:
  // ceiling the already-rounded perPerson would turn 30.0033 into 30, not 31.
  const grandCents = Math.round(base.grand * 100);
  const unitCents = people * 100;
  let perPerson = Math.floor(grandCents / unitCents);
  // An exact integer comparison rather than Math.ceil on a float quotient, so a
  // share that is already whole is never bumped by floating-point noise.
  if (perPerson * unitCents < grandCents) perPerson += 1;
  const newGrandCents = perPerson * unitCents;
  const extraCents = newGrandCents - grandCents;
  return {
    tip: (Math.round(base.tip * 100) + extraCents) / 100,
    grand: newGrandCents / 100,
    perPerson,
    extra: extraCents / 100,
  };
}
