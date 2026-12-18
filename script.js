const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const messageDisplay = document.getElementById("message");

let expression = "";
let justCalculated = false;

const operators = ["+", "-", "*", "/"];

function updateDisplay() {
    expressionDisplay.textContent = expression || "Ready when you are";
    resultDisplay.textContent = expression || "0";
}

function showMessage(message = "") {
    messageDisplay.textContent = message;
}

function addValue(value) {
    showMessage();

    if (justCalculated && !operators.includes(value)) {
        expression = "";
    }
    justCalculated = false;

    if (operators.includes(value)) {
        if (!expression && value !== "-") return;

        const lastCharacter = expression.slice(-1);
        if (operators.includes(lastCharacter)) {
            expression = expression.slice(0, -1) + value;
        } else {
            expression += value;
        }
    } else if (value === ".") {
        const currentNumber = expression.split(/[+\\-*/]/).pop();
        if (currentNumber.includes(".")) return;
        expression += currentNumber === "" ? "0." : ".";
    } else {
        expression += value;
    }

    updateDisplay();
}

function calculate() {
    if (!expression) return;

    if (operators.includes(expression.slice(-1))) {
        showMessage("Complete the calculation first.");
        return;
    }

    if (!/^[0-9+*/.\\-\\s]+$/.test(expression)) {
        showMessage("Invalid calculation.");
        return;
    }

    try {
        const answer = Function('"use strict"; return (' + expression + ')')();

        if (typeof answer !== "number" || !Number.isFinite(answer)) {
            showMessage("Cannot divide by zero.");
            return;
        }

        const roundedAnswer = String(Number(answer.toFixed(10)));
        expressionDisplay.textContent = expression + " =";
        resultDisplay.textContent = roundedAnswer;
        expression = roundedAnswer;
        justCalculated = true;
        showMessage();
    } catch (error) {
        showMessage("Invalid calculation.");
    }
}

function clearCalculator() {
    expression = "";
    justCalculated = false;
    expressionDisplay.textContent = "Ready when you are";
    resultDisplay.textContent = "0";
    showMessage();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    showMessage();
    updateDisplay();
}

document.querySelector(".buttons").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.action === "clear") {
        clearCalculator();
    } else if (button.dataset.action === "delete") {
        deleteLast();
    } else if (button.dataset.action === "equals") {
        calculate();
    } else if (button.dataset.value !== undefined) {
        addValue(button.dataset.value);
    }
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9.]$/.test(event.key) || operators.includes(event.key)) {
        addValue(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});
