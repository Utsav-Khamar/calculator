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

for (let button of buttons) {
    button.addEventListener('click', display);
}






function display(e) {

    if (e.target.classList.contains('number') || e.target.classList.contains('operation')) {
        currentInput.textContent = e.target.textContent;
        if (history.textContent === '0') {
            history.textContent = null;
        }
        history.textContent += e.target.textContent;
    }

}