const prompt = require ("prompt-sync")();

const num1 = parseInt(prompt(" Enter the first number : "));
const num2 = parseInt(prompt("Enter the second number : "));
const num3 = parseInt(prompt("Enter the 3rd number :"));


for (i = 1; i <= num1 && i <= num2 && i <=num3; i++)
{
   if (num1 % i == 0 && num2 % i == 0 && num3 % i == 0)
    hcf = i;
  
}
console.log(`The HCF of ${num1} , ${num2} and ${num3} is ${hcf}`);


