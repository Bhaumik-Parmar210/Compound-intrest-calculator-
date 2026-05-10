// Principal Amount
let P = 40000;

// Rate of Interest
let r = 10;

// Number of times interest compounded
let n = 1;

// Time in years
let t = 3;

// Compound Interest Formula
let A = P * Math.pow((1 + (r / (n * 100))), n * t);

// Final Compound Interest
let CI = A - P;

// Display Result
document.getElementById("result").innerHTML =
"Compound Interest after " + t + " years is ₹" + CI.toFixed(2);

// Console Output
console.log("Compound Interest:", CI);