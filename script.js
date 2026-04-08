var first = prompt("Enter first value");
var second = prompt("Enter second value");

var sum = Number(first) + Number(second);
var concat = first + second;

console.log("Type of first value: " + (isNaN(first) ? "String" : "Number"));
console.log("Type of second value: " + (isNaN(second) ? "String" : "Number"));

console.log("Sum = " + sum);
console.log("Concatenation = " + concat);