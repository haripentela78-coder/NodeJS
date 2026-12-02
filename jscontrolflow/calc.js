const prompt = require('prompt-sync')();

//const calc = ['+', '-', '*', '/'];
const act = prompt("Enter the calc action");
const i = Number(prompt("Enter the number of i :"));
const j = Number(prompt("Enter the number j :"));
switch(act)
{
case '+' : 
           let sum = i+j;
           console.log(`The addition of ${i} and ${j} is : ${sum}`);
           break;
case '-' :
           let sub = i - j;
           console.log(`The subtraction of ${i} and ${j} is : ${sub}`);
           break;
case '*' :
            let mult = i*j;
           console.log(`The multiplication of ${i} and ${j} is : ${mult}`);
           break;
case '/' :
            let div = i/j;
           console.log(`The division of ${i} and ${j} is : ${div}`);
           break;
default :
        console.log("not in the calc")
   
}