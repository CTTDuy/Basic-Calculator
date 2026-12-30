# Basic Calculator

[![Tests](https://github.com/CTTDuy/Basic-Calculator/actions/workflows/tests.yml/badge.svg?branch=master)](https://github.com/CTTDuy/Basic-Calculator/actions/workflows/tests.yml?query=branch%3Amaster)

A small calculator in plain HTML, CSS and JavaScript. Open `index.html` in a browser; there is nothing to install.

- Adds, subtracts, multiplies and divides, in the right order: `2+3*4` is 14.
- Works with the mouse or the keyboard. Enter gives the result, Backspace deletes one character, Esc clears.
- Says so when a sum is unfinished or divides by zero.

## Tests

With Node 18 or newer:

```bash
node --test tests/*.test.js
```

## History

I first wrote this in June 2020 while learning JavaScript. It used `eval()`, which runs any code it is given, and a mistyped sum did nothing at all. In December 2026 I replaced `eval()` with a small parser and added keyboard support and tests.
