const prompt = require('prompt-sync')();

const n = Number(prompt("Enter the  value of n :"));

/*
//console.log("To find the factorial of a number ${n}");
let fact =1 ;
for (i = 1; i <= n; i++ )
{ if (i > 1)
   
        fact = fact * i;
  
}
console.log(fact);
*/
let fact = 1;
for (i= n; i >=1; i--)
{
    
       fact = fact *i;
}
console.log(fact);