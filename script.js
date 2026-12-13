function add(num1, num2) {
    return (num1 + num2);
}

function subtract(num1, num2) {
    return (num1 - num2);
}

function multiply(num1, num2) {
    return (num1 * num2);
}

function divide(num1, num2) {
    return (num1 / num2);
}

let currentInput = document.querySelector('.display');
let history = document.querySelector('.history');
let buttons = document.querySelectorAll('button');

let expression = ['0'];
let resetExpression = false;

let operators = ['+', '-', '/', '*'];

let numbers = document.querySelectorAll('.number');
for (let n of numbers) {
    n.addEventListener('click', (e) => {
        handleInput(e);
        showInput();
    });
}

function handleInput(e) {
    let currentInput = e.target.textContent;

    if (operators.includes(expression.at(-1))) {
        expression.push(currentInput);
    }
    else {
        if (expression.at(-1) === '0' || resetExpression) {
            expression[expression.length - 1] = currentInput;
            resetExpression = false;
        }
        else {
            expression[expression.length - 1] += currentInput;
        }
    }
    console.log(`HandleInput: ${expression}`);
}

let operations = document.querySelectorAll('.operation');
for (let operation of operations) {
    operation.addEventListener('click', (e) => {
        handleOperation(e);
        showInput();
    });
}

function handleOperation(e) {
    resetExpression = false;
    let currentOperation = e.target.textContent;

    if (operators.includes(expression.at(-1))) {
        expression[expression.length - 1] = currentOperation;
    }
    else {
        if (expression.length === 3) {
            executeEquation();
        }
        expression.push(currentOperation);
    }
    console.log(`HandleOperation: ${expression}`);
}

let decimal = document.querySelector('.decimal-point');
decimal.addEventListener('click', (e) => {
    handleDecimalPoint(e);
    showInput();
});

function handleDecimalPoint(e) {
    if (operators.includes(expression.at(-1))) {
        expression.push('0.');
    }
    else if (resetExpression) {
        expression[expression.length - 1] = '0.';
        resetExpression = false;
    }
    else {
        if (!expression.at(-1).includes('.')) {
            expression[expression.length - 1] += e.target.textContent;
        }
    }
    console.log(`HandleDecimal: ${expression}`);

}

let equals = document.querySelector('.equals');
equals.addEventListener('click', () => {
    if (expression.length === 3) {
        executeEquation();
        resetExpression = true;

    } else if (expression.length < 3) {
        expression.length = 1;
    }
    showInput();
});

function executeEquation() {

    let firstElement = parseFloat(expression[0]);
    let secondElement = parseFloat(expression[2]);
    let sign = expression[1];
    let answer;

    switch (sign) {
        case '+':
            answer = add(firstElement, secondElement);
            break;
        case '-':
            answer = subtract(firstElement, secondElement);
            break;
        case '/':
            answer = divide(firstElement, secondElement);
            break;
        case '*':
            answer = multiply(firstElement, secondElement);
            break;
        default:
        // Optional: Code to run if no cases match
    }

    answer = String(answer);
    expression.splice(0, 3, answer);

    console.log(`HandleExecution: ${expression}`);
}


function showInput() {
    history.textContent = expression.join('');
    currentInput.textContent = expression.at(-1);
    console.log(`ShowInput: ${expression}`);
}