// Unit 4: Interactive Simple Calculator
const firstInput = document.getElementById("number1");
const secondInput = document.getElementById("number2");
const result = document.getElementById("result");

function calculate(operation) {
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);

  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  let answer;
  switch (operation) {
    case "add":
      answer = first + second;
      break;
    case "subtract":
      answer = first - second;
      break;
    case "multiply":
      answer = first * second;
      break;
    case "divide":
      if (second === 0) {
        result.textContent = "Division by zero is not allowed.";
        return;
      }
      answer = first / second;
      break;
    default:
      result.textContent = "Select a valid operation.";
      return;
  }

  result.textContent = `Answer: ${answer}`;
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});

document.getElementById("clear").addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  result.textContent = "Your answer will appear here.";
});
