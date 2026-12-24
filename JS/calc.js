// The maths, kept apart from the page so it can be tested with Node.
// Reads "2+3*4" itself instead of calling eval(), which would run any code typed in.
(function (root) {
  const RANK = { "+": 1, "-": 1, "*": 2, "/": 2 };

  function tokens(text) {
    const out = [];
    let i = 0;
    while (i < text.length) {
      const afterValue = out.length > 0 && typeof out[out.length - 1] === "number";
      // A minus at the start or right after another sign belongs to the number.
      const m = /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(text.slice(i));
      if (m && !(afterValue && m[0][0] === "-")) {
        if (afterValue) throw new Error("Unexpected number");
        out.push(Number(m[0]));
        i += m[0].length;
      } else if (afterValue && RANK[text[i]]) {
        out.push(text[i++]);
      } else {
        throw new Error("Unexpected " + text[i]);
      }
    }
    if (typeof out[out.length - 1] !== "number") throw new Error("Unfinished");
    return out;
  }

  function apply(a, op, b) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  }

  /** "2+3*4" -> 14. Throws if the text is not a complete sum. */
  function calculate(text) {
    const values = [], ops = [];
    const reduce = () => {
      const b = values.pop(), a = values.pop();
      values.push(apply(a, ops.pop(), b));
    };
    for (const t of tokens(text)) {
      if (typeof t === "number") {
        values.push(t);
      } else {
        while (ops.length && RANK[ops[ops.length - 1]] >= RANK[t]) reduce();
        ops.push(t);
      }
    }
    while (ops.length) reduce();
    if (!Number.isFinite(values[0])) throw new Error("Too large");
    // 0.1 + 0.2 should read 0.3, not 0.30000000000000004.
    return Number(values[0].toPrecision(12));
  }

  /** What the display shows after pressing a key. */
  function press(text, key) {
    if ("+-*/".includes(key)) {
      if (text === "" || text === "-") return key === "-" ? "-" : text;
      // Allow 5*-2, otherwise a second sign replaces the first.
      if (/[*/]$/.test(text) && key === "-") return text + key;
      return text.replace(/[+\-*/]+$/, "") + key;
    }
    const number = /(\d+\.?\d*|\.\d*)?$/.exec(text)[0];
    if (key === "." && number.includes(".")) return text;
    if (key === ".") return text + (number === "" ? "0." : ".");
    if (number === "0") return text.slice(0, -1) + (Number(key) === 0 ? "0" : key);
    if (key === "00" && number === "") return text + "0";
    return text + key;
  }

  const api = { calculate, press };
  if (typeof module !== "undefined") module.exports = api;
  else root.Calc = api;
})(this);
