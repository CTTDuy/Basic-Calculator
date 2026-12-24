const test = require("node:test");
const assert = require("node:assert");
const { calculate, press } = require("../JS/calc.js");

const type = (keys) => keys.reduce(press, "");

test("sums", () => {
  for (const [text, want] of [["2+3*4", 14], ["8/2-1", 3], ["10-2-3", 5], ["100/10/2", 5], ["5*-2", -10], ["-3+5", 2],
    ["0.1+0.2", 0.3], [".5*4", 2], ["7", 7], ["1.", 1], ["1e+21*2", 2e21]]) assert.strictEqual(calculate(text), want, text);
});

test("refuses what is not a sum", () => {
  for (const text of ["", "2+", "*3", "2++3", "2 3", "alert(1)", "1.2.3", "1/0", "0/0"]) assert.throws(() => calculate(text), text);
});

test("keys", () => {
  for (const [keys, want] of [[["1", "+", "*", "2"], "1*2"], [["*", "5"], "5"], [["-", "5"], "-5"], [["-", "+"], "-"], [["5", "*", "-", "2"], "5*-2"],
    [["5", "*", "-", "+", "2"], "5+2"], [["1", ".", ".", "5"], "1.5"], [[".", "5"], "0.5"], [["0", "0", "7"], "7"], [["00"], "0"],
    [["1", "00"], "100"], [["1", "+", "00", "3"], "1+3"], [["1", ".", "0", "5"], "1.05"]]) assert.strictEqual(type(keys), want, keys.join(" "));
});
