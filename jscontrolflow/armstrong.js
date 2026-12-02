const prompt = require('prompt-sync')();
/*let sum = 0;
let n = Number(prompt("Enter the number to find the armstrong :"));
let ln = n.toString().length;
console.log(ln);
let temp = n;

while ( temp > 0)
{
  rem = temp%10;
  sum+= rem ** ln;
  temp = parseInt(temp/10);
//console.log("The sum of the value is :", ${sum});
}

if (sum == n)
    console.log(`${n} is armstrong`);
else
    console.log(`${n} is not armstrong`);
*/


// to find the armstrong numbers in interval


let a1 = Number(prompt("Enter the number for the first number :"));
let a2 = Number(prompt("Enter the number for the last number :"));
for ( i = a1; i <= a2; i++)

{
 let sum = 0;
let ln = i.toString().length;
// console.log(ln);
let temp = i;
while ( temp > 0)

{
  rem = temp%10;
  sum+= rem ** ln;
  temp = parseInt(temp/10);

}
if (sum == i)
    console.log(`${i} is armstrong`);
else
     console.log(`${i} is not an armstrong`); 
}
