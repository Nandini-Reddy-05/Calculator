let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function appendFunction(func) {
    display.value += func + "(";
}

function appendConstant(constant) {
    if (constant === "pi") {
        display.value += Math.PI;
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        expression = expression.replace(/sin\((.*?)\)/g, "Math.sin($1)");
        expression = expression.replace(/cos\((.*?)\)/g, "Math.cos($1)");
        expression = expression.replace(/tan\((.*?)\)/g, "Math.tan($1)");
        expression = expression.replace(/log\((.*?)\)/g, "Math.log10($1)");
        expression = expression.replace(/ln\((.*?)\)/g, "Math.log($1)");
        expression = expression.replace(/sqrt\((.*?)\)/g, "Math.sqrt($1)");
        expression = expression.replace(/\^/g, "**");

        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}
