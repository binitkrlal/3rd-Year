//function--> a block of code//
function fun()
{
    console.log("This is a function..");
}
//function call
fun()
// Function to get sum of n natural numbers
function sumOfNatural(n) {
    return (n * (n + 1)) / 2; 
}

// Function to get factorial of n
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

// Function to get permutation (nPr = n! / (n-r)!)
function permutation(n, r) {
    return factorial(n) / factorial(n - r);
}

