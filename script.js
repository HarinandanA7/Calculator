// GET VALUES
function getValues() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    return { num1, num2 };
}

// ADD
function add() {
    let { num1, num2 } = getValues();
    display(num1 + num2);
}

// SUBTRACT
function subtract() {
    let { num1, num2 } = getValues();
    display(num1 - num2);
}

// MULTIPLY
function multiply() {
    let { num1, num2 } = getValues();
    display(num1 * num2);
}

// DIVIDE
function divide() {
    let { num1, num2 } = getValues();

    if (num2 === 0) {
        display("Error: Division by zero");
        return;
    }

    display(num1 / num2);
}

// MODULUS
function modulus() {
    let { num1, num2 } = getValues();
    display(num1 % num2);
}

// DISPLAY
function display(result) {
    document.getElementById("result").textContent = "Result: " + result;
}

// CLEAR
function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    display("");
}