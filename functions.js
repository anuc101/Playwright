"use strict";
function message() {
    console.log("hello");
}
message();
function call(name, id) {
    console.log(name + " " + "and" + " " + id);
}
call("Anu", 36);
function addition(a, b) {
    let sum = a + b;
    return sum;
}
let result = addition(50, 100);
console.log(result);
console.log(addition(20, 10));
function throwError(message) {
    throw new Error(message);
}
throwError("This is an error message");
