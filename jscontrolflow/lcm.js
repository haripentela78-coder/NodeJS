const prompt = require('prompt-sync')();

const n = parseInt(prompt(" Enter the first number : "));
const m = parseInt(prompt("Enter the 2nd number : "));
let min = (n > m) ? n : m;
while (true)
{
    if(min % n == 0 && min % m == 0)
    {
        console.log( `The lcm of ${n} and ${m} is ${min}`);
        break;
    }
    min++;
}


/*for ( i = 1; i<= n; i++)
{
    n1 = n*i;
   for (j= 1; j<=m; j++)
   {
     m1 = m1*j;
      if (n1 == m1)
      console.log(n1);   

    }

}*/