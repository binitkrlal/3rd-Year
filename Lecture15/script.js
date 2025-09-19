function fun()
{
    return "fun function"
}
console.log(fun());
 let fun1=()=>{
    return "this is a fun 1 arrow function"
 }
 console.log(fun1());

 let fun2=()=>"this is a fun2 arrow function";
  console.log(fun2());

  //write an arrow function to get factorial of n
  const factorial = (n) => {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
};
console.log(factorial(6)); 
