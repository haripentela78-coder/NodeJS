const prompt =require('prompt-sync')();
const num = parseInt(prompt("Enter the number : "));
let n1 = 0, n2 = 1;

for (i= 1; i<=num ; i++)
{
    let fibo = n1 + n2;
    n1 = n2;
    n2 = fibo;
    fibo = n1;
    console.log(fibo);
    
}