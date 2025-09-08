const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
const specialChars = ["%", "*", "/", "-", "+", "="];
let output = "";

// console.log(display, buttons);

const calculate = (btnValue) => {
    display.focus();
    if(btnValue === "=" && output !== ""){
        // if output has '%' , replace with '/100' before evaluating
        output = eval(output.replace("%", "/100"));
    } else if(btnValue === "AC") {
        output = "";
    } else if(btnValue === "DEL"){
        // if DEL button was cicked, removed the last character from the output
        output = output.toString().slice(0, -1);
    } else {
        // if button is empty and button is specialChars then return
        if(output === "" && specialChars.includes(btnValue)) return;
        output += btnValue;
    }
    display.value = output;
    console.log(btnValue);
}

// Update the display with the current output
// display.value = output;

// add event listener to buttons, calculate() onclick
buttons.forEach((button) => {
    // button click listener calls calculate() with dataset value as argument
    // button.addEventListener("click", (e) => console.log(e.target.dataset.value))
    button.addEventListener("click", (e) => calculate(e.target.dataset.value))
}) 