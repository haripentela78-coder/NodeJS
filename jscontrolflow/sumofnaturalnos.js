const prompt = require('prompt-sync')();
let sum = 0;
const n = parseInt(prompt("Enter the number of terms  :"));
for (i = 1; i <= n; i++)
{
    sum = sum + i;
   
}
 console.log(sum);