# Conventions — how code and screens are done here

## Code
- Plain HTML + ES modules, no build step, no dependencies.
- All arithmetic lives in `split.js` as pure functions, so it can be tested; the
  page (`index.html`) only reads inputs and renders. *Why:* the North Star says a
  number must never fail to add up, and only pure logic can be proved.
- Money is rounded to 2 decimals with `round2`. Displayed with `toFixed(2)`.
- Comments: the *why*, not the *what*.

## Screens
- Phone only: 375 × 812, check 320 for wrapping. Left-to-right, English.
- One screen. Inputs on top, the result card below, the per-person number is the
  biggest thing on the screen.
- Colours: background #faf7f2, text #222, card #fff, error #b00020.
- Errors are written for a person ("people must be a whole number, at least 1"),
  never a stack trace or NaN.
