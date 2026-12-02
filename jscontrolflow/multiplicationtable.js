const prompt = require('prompt-sync')();

const n = Number(prompt("Enter the value :"));
console.log(`The multiplication table of ${n} :`);

for (i = 1; i<=10; i++)
{
    R = n * i;
    console.log(`${n} * ${i} = ${R}`);
}