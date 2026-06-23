function reverse(str){
    let reverse=""
    for (let i ; i>0 ;i++){
        reverse=str[i]+reverse   
    }
    return reverse

}
// Count Characters
function countCharacters(str) {
    return str.length;
}


// Find Maximum
function findMax(arr) {
    return Math.max(arr);
}

// Find Minimum
function findMin(arr) {
    return Math.min(arr);
}
// Factorial
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
// Prime Number Check
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}