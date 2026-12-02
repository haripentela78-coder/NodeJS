const prompt = require('prompt-sync')();

 let num = Number(prompt( `Enter the number : `));
  let isprime = true;
 for( i = 2 ; i< num ; i++ )
 {
    if (num % i == 0)
    {
       isprime = false;
       break;  

    }
   }
   if (isprime == false)
  
        console.log(` The given number ${num} is  not prime number `);
  else 
        console.log(` The given number ${num} is  prime number `);

  
   // print the prime numbers interval by using an array

  const p = Number(prompt(" Enter the starting number :"));
  const q = Number(prompt("Enter the End number :"));
  console.log(`The prime numbers between ${p} and ${q} are : `)
  console.log(" Prime numbers are : ");
  
   for ( i = p ; i< q; i++)
   {
    let flag = 0;
    for ( j = 2; j < i; j++)
     if (i % j == 0)
     {
        flag = 1;
        break;
     }
       
      if (i == 1 || i > 1 && flag == 0) // added i == 1 to print 1 as well
        console.log(i);           
    }




  // print the prime numbers interval by using an array
  let pr = [];
  const l = Number(prompt(" Enter the starting number :"));
  const n = Number(prompt("Enter the End number :"));
  console.log(`The prime numbers between ${l} and ${n} are : `)
  
   for ( i = l ; i< n; i++)
   {
    let flag = 0;
    for ( j = 2; j < i; j++)
     if (i % j == 0)
     {
        flag = 1;
        break;
     }

      if (i == 1 || i > 1 && flag == 0)
        pr.push(i);          // adds a new element to the array
    }
     console.log(" Prime numbers are : ", pr);   // the values prints in the array form

