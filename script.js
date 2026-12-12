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

let first, operation, second;


let currentInput = document.querySelector('.display');
let history = document.querySelector('.history');
let buttons = document.querySelectorAll('button');

let expression = ['0'];
let isLastElementDigit = true;
let isLastElementOperation = false;
let resetExpression = false;
for (let button of buttons) {
    button.addEventListener('click', display);
}


function evaluateExpression() {
    let firstElement = parseFloat(expression[0]);
    let secondElement = parseFloat(expression[2]);
    let operation = expression[1];
    let answer;

    switch (operation) {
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
    answer = answer + ""; // Convert to strings
    expression.splice(0, 3);
    expression.unshift(answer);
}



function display(e) {

    if (e.target.classList.contains('number')) {
        // if topmost element in stack is number
        if (isLastElementDigit) {
            if (resetExpression || expression[expression.length - 1] === '0') {
                expression[expression.length - 1] = e.target.textContent;
                resetExpression = false;
            }
            else {
                // concat the latest number from input to the topmost number in stack
                expression[expression.length - 1] += e.target.textContent;
            }
        }
        // if topmost element in stack is operation
        else {
            expression.push(e.target.textContent);
            isLastElementDigit = true;
            isLastElementOperation = false;
        }
    }

    else if (e.target.classList.contains('operation')) {
        resetExpression = false;
        if (expression.length > 0) {
            //if topmost element in stack is operation
            if (isLastElementOperation) {
                //Replace the last operation choice with the latest choice
                expression[expression.length - 1] = e.target.textContent;
            }
            // if topmost element in stack is number
            else {
                expression.push(e.target.textContent);
                isLastElementDigit = false;
                isLastElementOperation = true;
            }
        }

    }

    else if (e.target.classList.contains('decimal-point')) {
        if (isLastElementDigit) {
            if (resetExpression) {
                expression[expression.length - 1] = '0' + e.target.textContent;
                resetExpression = false;
            }
            else if (!expression[expression.length - 1].includes('.')) {
                expression[expression.length - 1] += e.target.textContent;
            }
        }
        else {
            expression.push('0' + e.target.textContent);
            isLastElementDigit = true;
            isLastElementOperation = false;
        }
    }

    else if (e.target.classList.contains('equals')) {
        if (expression.length === 3) {
            evaluateExpression();
            resetExpression = true;
        }
        else {
            currentInput.textContent = expression[0];
            history.textContent = expression[0];
        }

    }

    if (expression.length > 3) {
        evaluateExpression();
    }
    currentInput.textContent = expression[expression.length - 1];
    history.textContent = null;
    for (let element of expression) {
        history.textContent += element;
    }


    console.log(expression);


}