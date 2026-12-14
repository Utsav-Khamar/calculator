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

let expression = ['0'];
let resetExpression = false;
let preciseAnswer = null;

let operators = ['+', '-', '/', '*'];

let numbers = document.querySelectorAll('.number');
for (let n of numbers) {
    n.addEventListener('click', (e) => {
        handleInput(e.target.textContent);
        showInput();
    });
}

function handleInput(currentInput) {
    if (expression.length === 1) {
        preciseAnswer = null;
    }

    if (operators.includes(expression.at(-1))) {
        expression.push(currentInput);
    }
    else {
        if (expression.at(-1) === '0' || resetExpression || isNaN(expression.at(-1))) {
            expression[expression.length - 1] = currentInput;
            resetExpression = false;
        }
        else {
            let digitCount = expression.at(-1).replace(/[.-]/g, '').length;

            if (digitCount < 12) {
                expression[expression.length - 1] += currentInput;
            }
        }
    }
    console.log(`HandleInput: ${expression}`);
}

let operations = document.querySelectorAll('.operation');
for (let operation of operations) {
    operation.addEventListener('click', (e) => {
        handleOperation(e.target.textContent);
        showInput();
    });
}

function handleOperation(currentOperation) {
    resetExpression = false;
    if (expression.at(-1).endsWith('.')) {
        expression[expression.length - 1] = expression.at(-1).slice(0, -1);
    }

    if (operators.includes(expression.at(-1))) {
        expression[expression.length - 1] = currentOperation;
    }
    else if (!isNaN(expression.at(-1))) {
        if (expression.length === 3) {
            executeEquation();
            if (isNaN(expression.at(-1))) {
                console.log('Error hit');
                return;
            }
        }
        expression.push(currentOperation);
    }
    console.log(`HandleOperation: ${expression}`);
}

let decimal = document.querySelector('.decimal-point');
decimal.addEventListener('click', (e) => {
    handleDecimalPoint(e.target.textContent);
    showInput();
});

function handleDecimalPoint(dot) {
    if (operators.includes(expression.at(-1))) {
        expression.push('0.');
    }
    else if (resetExpression || isNaN(expression.at(-1))) {
        if (expression.length === 1) {
            preciseAnswer = null;
        }
        expression[expression.length - 1] = '0.';
        resetExpression = false;
    }
    else {
        if (!expression.at(-1).includes('.')) {
            if (expression.length === 1) {
                preciseAnswer = null;
            }
            expression[expression.length - 1] += dot;
        }
    }
    console.log(`HandleDecimal: ${expression}`);

}

let equals = document.querySelector('.equals');
equals.addEventListener('click', () => {
    handleEquals();
    showInput();
});

function handleEquals() {
    if (expression.length === 3) {
        executeEquation();
    } else if (expression.length < 3) {
        expression.length = 1;
    }
    resetExpression = true;

}
function executeEquation() {

    let firstElement = preciseAnswer ?? parseFloat(expression[0]);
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

    if (!Number.isFinite(answer)) {
        preciseAnswer = null;
        expression = ['Error'];
        return;
    }

    preciseAnswer = answer;

    let formattedAnswer = answer.toLocaleString('en-US', {
        useGrouping: false,
        maximumSignificantDigits: 12
    });

    if (formattedAnswer.replace(/[.-]/g, '').length > 12) {
        formattedAnswer = answer.toExponential(6);
    }

    expression.splice(0, 3, formattedAnswer);
    console.log(`HandleExecution: ${expression}`);
}


function showInput() {
    history.textContent = expression.join('');
    currentInput.textContent = expression.at(2) ?? expression.at(0);
    console.log(`ShowInput: ${expression}`);
}

let cancelButton = document.querySelector('.cancel');
cancelButton.addEventListener('click', () => {
    handleClear();
    showInput();
});

function handleClear() {
    expression = ['0'];
    resetExpression = false;
    preciseAnswer = null;
}

let deleteButton = document.querySelector('.delete');
deleteButton.addEventListener('click', () => {
    handleDelete();
    showInput();
});

function handleDelete() {

    if (resetExpression || expression.at(-1) === 'Error' || expression.at(-1).includes('e')) {
        handleClear();
        return;
    }
    if (expression.length === 1) {
        preciseAnswer = null;
    }

    expression[expression.length - 1] = expression.at(-1).slice(0, -1);

    if (expression.at(-1) === '' || expression.at(-1) === '-') {
        expression.pop();
    }

    if (expression.length === 0 || expression.at(-1) === '-0') {
        handleClear();
    }

    if (expression.length === 1 && preciseAnswer !== null) {
        resetExpression = true;
    }
}


document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
    }
    let key = e.key;

    switch (key) {
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            handleInput(key);
            break;

        case '+':
        case '-':
        case '*':
        case '/':
            handleOperation(key);
            break;

        case '.':
            handleDecimalPoint(key);
            break;

        case '=':
        case 'Enter':
            handleEquals();
            break;

        case 'Backspace':
            handleDelete();
            break;

        case 'Escape':
            handleClear();
            break;

        default:
            return;
    }

    e.preventDefault();
    showInput();
});