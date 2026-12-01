$(function () {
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

    $("#calc-form").on("submit", function (event) {
        event.preventDefault();

        const leftRaw = $("#left-num").val().trim();
        const rightRaw = $("#right-num").val().trim();
        const op = $("#operator").val();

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

    setInterval(function () {
        alert("Please, use me...");
    }, 30000);
});
