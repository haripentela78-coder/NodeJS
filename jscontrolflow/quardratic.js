const prompt = require('prompt-sync')();

let a = Number(prompt("Enter the first number a :"));
let b = Number(prompt("Enter the second number b :"));
let c = Number(prompt("Enter the third number c:"));

let disc =  b*b - 4*a*c

if (disc > 0)
{
    let root1 = (-b + Math.sqrt(disc)) / (2*a);
    let root2 = (-b - Math.sqrt(disc)) / (2*a);
    console.log(`The roots of quardratic equation are ${root1} and ${root2}`);
}
else if (disc == 0)
{
    let root = -b/(2*a);
    console.log(`The roots of quadratic equation are ${root}`);
}
else
{
  let realpart = (-b/(2*a)).toFixed(2);
  let impart = (Math.sqrt(-disc)/(2*a)).toFixed(2);
  console.log(`The roots of quadratic equation are ${realpart}+${impart}i and ${realpart}-${impart}i); `)

}
