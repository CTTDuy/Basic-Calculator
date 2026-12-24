const display = document.querySelector(".value");
const message = document.querySelector(".message");
let done = false; // the display shows a result, so the next digit starts a new sum

function handle(key) {
  message.textContent = "";
  if (key === "clear") {
    display.value = "";
  } else if (key === "back") {
    display.value = done ? "" : display.value.slice(0, -1);
  } else if (key === "=") {
    if (display.value === "") return;
    try {
      display.value = String(Calc.calculate(display.value));
      done = true;
    } catch (error) {
      message.textContent = error.message === "Division by zero" ? "Can't divide by zero" : "Check the sum";
    }
    return;
  } else {
    const start = done && !"+-*/".includes(key) ? "" : display.value;
    display.value = Calc.press(start, key);
  }
  done = false;
  display.scrollLeft = display.scrollWidth;
}

document.querySelector(".calculator").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) handle(button.dataset.key);
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = { Enter: "=", Escape: "clear", Backspace: "back", ",": "." }[event.key] || event.key;
  if (!/^(\d|[-+*/.=]|clear|back)$/.test(key)) return;
  event.preventDefault(); // Enter would also press the focused button
  handle(key);
});
