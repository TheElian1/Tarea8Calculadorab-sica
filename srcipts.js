const operaciones = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => b !== 0 ? a / b : "Error",
  "%": (a, b) => a % b,
  "^": (a, b) => Math.pow(a, b)
};
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const resultado = document.getElementById("resultado");
const botones = document.querySelectorAll(".buttons button");

botones.forEach(btn => {
  btn.addEventListener("click", () => {
    const op = btn.dataset.op;
    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);
    const res = operaciones[op](a, b);
    resultado.textContent = res;
  });
});