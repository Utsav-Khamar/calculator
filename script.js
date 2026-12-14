/* =========================
   DOM References
========================= */

const currentInput = document.querySelector('.display');
const history = document.querySelector('.history');

const numbers = document.querySelectorAll('.number');
const operations = document.querySelectorAll('.operation');

const decimal = document.querySelector('.decimal-point');
const equals = document.querySelector('.equals');
const cancelButton = document.querySelector('.cancel');
const deleteButton = document.querySelector('.delete');


/* =========================
   Calculator State
========================= */

// Stores the first operand, operator and second operand.
let expression = ['0'];

// Determines whether the next numeric input starts a new calculation.
let resetExpression = false;

// Preserves the unrounded result for subsequent calculations.
let preciseAnswer = null;

const operators = ['+', '-', '/', '*'];


/* =========================
   Arithmetic Functions
========================= */

function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    return num1 / num2;
}


/* =========================
   Input Handling
========================= */

function handleInput(currentInput) {
    if (expression.length === 1) {
        preciseAnswer = null;
    }

    // Start a new operand after an operator.
    if (operators.includes(expression.at(-1))) {
        expression.push(currentInput);
    }
    else {
        // Replace zero, a previous result or an error with the new input.
        if (expression.at(-1) === '0' ||
            resetExpression ||
            isNaN(expression.at(-1))) {

            expression[expression.length - 1] = currentInput;
            resetExpression = false;
        }
        else {
            // Limit each operand to 12 digits, excluding its sign and decimal point.
            const digitCount = expression.at(-1).replace(/[.-]/g, '').length;

            if (digitCount < 12) {
                expression[expression.length - 1] += currentInput;
            }
        }
    }
}

function handleOperation(currentOperation) {
    resetExpression = false;

    // Remove an unfinished decimal point before adding an operator.
    if (expression.at(-1).endsWith('.')) {
        expression[expression.length - 1] = expression.at(-1).slice(0, -1);
    }

    // Replace the previous operator if another operator is entered.
    if (operators.includes(expression.at(-1))) {
        expression[expression.length - 1] = currentOperation;
    }
    // Proceed only if the last element is a valid numeric operand.
    else if (!isNaN(expression.at(-1))) {

        // Evaluate the existing expression before chaining another operation.
        if (expression.length === 3) {
            executeEquation();
            // Stop the operation if the previous calculation resulted in an error.
            if (isNaN(expression.at(-1))) {
                return;
            }
        }
        expression.push(currentOperation);
    }
}

function handleDecimalPoint(dot) {
    // Start the second operand with a leading zero.
    if (operators.includes(expression.at(-1))) {
        expression.push('0.');
    }
    // Replace with a new decimal number after a completed calculation or an error.
    else if (resetExpression || isNaN(expression.at(-1))) {
        if (expression.length === 1) {
            preciseAnswer = null;
        }

        expression[expression.length - 1] = '0.';
        resetExpression = false;
    }
    else {
        // Allow only one decimal point per operand.
        if (!expression.at(-1).includes('.')) {
            if (expression.length === 1) {
                preciseAnswer = null;
            }

            expression[expression.length - 1] += dot;
        }
    }
}

function handleEquals() {
    // Execute the expression if it is complete
    if (expression.length === 3) {
        executeEquation();
    }
    // keep only the first operand if expression is incomplete
    else if (expression.length < 3) {
        expression.length = 1;
    }

    resetExpression = true;
}

function handleClear() {
    expression = ['0'];
    resetExpression = false;
    preciseAnswer = null;
}

function handleDelete() {
    // Clear completed results, errors and scientific notation.
    if (resetExpression ||
        expression.at(-1) === 'Error' ||
        expression.at(-1).includes('e')) {

        handleClear();
        return;
    }
    // Discard the previous precise result when modifying the first operand.I
    if (expression.length === 1) {
        preciseAnswer = null;
    }

    // Remove the last character from the current expression element.
    expression[expression.length - 1] = expression.at(-1).slice(0, -1);

    // Remove empty operands or standalone negative signs.
    if (expression.at(-1) === '' || expression.at(-1) === '-') {
        expression.pop();
    }

    if (expression.length === 0 || expression.at(-1) === '-0') {
        handleClear();
    }

    // Preserve the previous result when returning to a completed calculation.
    if (expression.length === 1 && preciseAnswer !== null) {
        resetExpression = true;
    }
}


/* =========================
   Calculation and Display
========================= */

function executeEquation() {
    // Preserve the available precision from previous calculations.
    const firstElement = preciseAnswer ?? parseFloat(expression[0]);
    const secondElement = parseFloat(expression[2]);
    const sign = expression[1];

    let answer;

    // Perform the selected arithmetic operation.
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
    }

    // Handle invalid or overflowing results.
    if (!Number.isFinite(answer)) {
        preciseAnswer = null;
        expression = ['Error'];
        return;
    }

    // Correct potential near-zero floating-point cancellation errors.
    if (sign === '+' || sign === '-') {
        const tolerance = 4 * Number.EPSILON *
            Math.max(Math.abs(firstElement), Math.abs(secondElement));

        if (Math.abs(answer) <= tolerance) {
            answer = 0;
        }
    }

    // Preserve the corrected result for subsequent calculations.
    preciseAnswer = answer;

    // Format the displayed result to a maximum of 12 significant digits.
    let formattedAnswer = answer.toLocaleString('en-US', {
        useGrouping: false,
        maximumSignificantDigits: 12
    });

    // Use scientific notation if the formatted result exceeds the digit limit.
    if (formattedAnswer.replace(/[.-]/g, '').length > 12) {
        formattedAnswer = answer.toExponential(6);
    }

    // Replace the evaluated expression with the formatted result.
    expression.splice(0, 3, formattedAnswer);
}
function showInput() {
    history.textContent = expression.join('');
    // Display the second operand if available; otherwise, display the first.
    currentInput.textContent = expression.at(2) ?? expression.at(0);
}


/* =========================
   Button Event Listeners
========================= */

for (const number of numbers) {
    number.addEventListener('click', (e) => {
        handleInput(e.target.textContent);
        showInput();
    });
}

for (const operation of operations) {
    operation.addEventListener('click', (e) => {
        handleOperation(e.target.textContent);
        showInput();
    });
}

decimal.addEventListener('click', (e) => {
    handleDecimalPoint(e.target.textContent);
    showInput();
});

equals.addEventListener('click', () => {
    handleEquals();
    showInput();
});

cancelButton.addEventListener('click', () => {
    handleClear();
    showInput();
});

deleteButton.addEventListener('click', () => {
    handleDelete();
    showInput();
});


/* =========================
   Keyboard Event Listener
========================= */

document.addEventListener('keydown', (e) => {
    // Preserve standard browser and operating system shortcuts.
    if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
    }

    const key = e.key;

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

    // Prevent default browser actions for handled calculator keys.
    e.preventDefault();
    showInput();
});