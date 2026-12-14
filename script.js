const input1 = document.getElementById("input3");
const input2 = document.getElementById("input2");

const plus = document.getElementById("add");
const minus = document.getElementById("subtract");
const multi = document.getElementById("multiply");
const divide = document.getElementById("divide");

const output = document.getElementById("output");


function action(operation) {
    let a = Number(input1.value);
    let b = Number(input2.value);

    if (operation === "+") {
        output.textContent = funplus(a, b);
    }

    if (operation === "-") {
        output.textContent = funminus(a, b);
    }

    if (operation === "*") {
        output.textContent = funmulti(a, b);
    }

    if (operation === "/") {
        output.textContent = fundivide(a, b);
    }
}


function funplus(a, b) {
    return a + b;
}


function funminus(a, b) {
    return a - b;
}


function funmulti(a, b) {
    return a * b;
}


function fundivide(a, b) {
    return a / b;
}


plus.addEventListener("click", () => action("+"));

minus.addEventListener("click", () => action("-"));

multi.addEventListener("click", () => action("*"));

divide.addEventListener("click", () => action("/"));