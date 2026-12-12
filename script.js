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

let expression = [];
let isLastElementDigit = false;
let isLastElementOperation = false;

for (let button of buttons) {
    button.addEventListener('click', display);
}






function display(e) {

    if (e.target.classList.contains('number') || e.target.classList.contains('operation') || e.target.classList.contains('decimal-point')) {

        if (e.target.classList.contains('number')) {
            // if topmost element in stack is number
            if (isLastElementDigit) {
                // concat the latest number from input to the topmost number in stack
                expression[expression.length - 1] += e.target.textContent;
            }
            // if topmost element in stack is operation
            else {
                expression.push(e.target.textContent);
                isLastElementDigit = true;
                isLastElementOperation = false;
            }
        }

        else if (e.target.classList.contains('operation')) {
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

        else if (e.target.classList.contains('decimal-point')) {
            if (isLastElementDigit) {
                if (!expression[expression.length - 1].includes('.')) {
                    expression[expression.length - 1] += e.target.textContent;
                }
            }
        }

        currentInput.textContent = expression[expression.length - 1];
        history.textContent = null;
        for (let element of expression) {
            history.textContent += element;
        }
        console.log(expression);
    }

}