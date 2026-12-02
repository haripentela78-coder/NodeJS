const prompt = require("prompt-sync")();
const num1 = parseInt(prompt("Enter the first number :"));
const num2 = parseInt(prompt("Enter the 2nd number :"));
const num3 = parseInt(prompt("Enter the 3rd number :"));

if ( num1 % 10 === num2 % 10 && num1 % 10 === num3 % 10)

    console.log (`The numbers ${num1} , ${num2} and ${num3} are ending with the same number !`);
else 
    console.log (`The numbers ${num1} , ${num2} and ${num3} are not ending with the same number !`);