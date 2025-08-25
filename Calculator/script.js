let input = document.getElementById("input");
let resultShow = document.querySelector(".result-show");

// Correct variable placement
let currentinput = "";
let operator = "";
let num1 = null;
let isOperatorClicked = false;

// Arithmetic operation functions
let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;
let per = (a, b) => a % b;

// Number buttons
let Numbers = document.querySelectorAll(".one,.two,.three,.four,.five,.six,.seven,.eight,.nine,.zero");

Numbers.forEach(button => {
  button.addEventListener("click", () => {
    currentinput += button.textContent;
    input.value = currentinput;
  });
});

// Operator buttons
let operators = document.querySelectorAll(".plus, .minus, .divide, .multiply, .percentage");

operators.forEach(button => {
  button.addEventListener("click", () => {
    if (currentinput === "") return;
    num1 = parseFloat(currentinput);
    operator = button.textContent;
    currentinput = "";
    input.value = operator;
    isOperatorClicked = true;
  });
});

// Equal (=) button
document.querySelector(".result-button").addEventListener("click", () => {
  if (currentinput === "" || num1 === null || operator === "") return;
  let num2 = parseFloat(currentinput);
  let result;

  switch (operator) {
    case "+":
      result = add(num1, num2);
      break;
    case "-":
      result = sub(num1, num2);
      break;
    case "*":
      result = mul(num1, num2);
      break;
    case "/":
      result = div(num1, num2);
      break;
    case "%":
      result = per(num1, num2);
      break;
    default:
      result = "Error";
  }

  input.value = result;
  resultShow.textContent = "RESULT: " + result;
  currentinput = result.toString();
  num1 = null;
  operator = "";
  isOperatorClicked = false;
});

// Clear button
document.querySelector(".clear").addEventListener("click", () => {
  input.value = "";
  resultShow.textContent = "Result";
  currentinput = "";
  operator = "";
  num1 = null;
  isOperatorClicked = false;
});
