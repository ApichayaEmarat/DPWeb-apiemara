const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-num");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-num");

function isNonNegativeInteger(value) {
    return /^\d+$/.test(value.trim());
}

function calculate(a, b, op) {
    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return a / b;
        case "%":
            return a % b;
        default:
            return NaN;
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = leftInput.value.trim();
    const rightRaw = rightInput.value.trim();
    const op = operatorSelect.value;

    if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
        alert("Error :(");
        console.log("Error :(");
        return;
    }

    const a = Number(leftRaw);
    const b = Number(rightRaw);

    if ((op === "/" || op === "%") && b === 0) {
        alert("It’s over 9000!");
        console.log("It’s over 9000!");
        return;
    }

    const result = calculate(a, b, op);
    alert(result);
    console.log(result);
});

setInterval(() => {
    alert("Please, use me...");
}, 30000);
