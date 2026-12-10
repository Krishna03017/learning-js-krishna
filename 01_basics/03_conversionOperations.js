score = "33";

console.log(typeof score);  // both perform the same function of checking the type of variable
//console.log(typeof(score)); // both perform the same function of checking the type of variable

let valueInNumber = Number(score); // converts string to number
console.log(typeof valueInNumber);
console.log(valueInNumber); 
console.log("=====")

scoreA = "33abc";

console.log(typeof scoreA);

let valueInNumberA = Number(scoreA);
console.log(typeof valueInNumberA); // returns Number though value is NaN
console.log(valueInNumberA); // NaN => Not a Number
console.log("=====")

scoreB = null;

console.log(typeof scoreB); // returns "object"
let valueInNumberB = Number(scoreB); // converts null to number
console.log(typeof valueInNumberB); // returns "number"
console.log(valueInNumberB); // returns 0
console.log("=====")

scoreC = undefined;

console.log(typeof scoreC); // returns "undefined"
let valueInNumberC = Number(scoreC); // converts undefined to number
console.log(typeof valueInNumberC); // returns "number"
console.log(valueInNumberC); // returns 0
console.log("=====")

scoreD = true;

console.log(typeof scoreD); // returns "boolean"
let valueInNumberD = Number(scoreD); // converts boolean to number
console.log(typeof valueInNumberD); // returns "number"
console.log(valueInNumberD); // returns 1, in case of false it would have returned 0
console.log("=====")

// the Number() function is used to convert a value to a number.

let isLoggedIn = "0";
let booleanIsLoggedIn = Boolean(isLoggedIn); // converts data value to boolean
console.log(booleanIsLoggedIn);

/*
for empty string, null, undefined, 0, NaN => returns false
for any other value => returns true
*/

let someNumber = 45;

let stringNumber = String(someNumber) // converts to a string value
console.log(stringNumber)
console.log(typeof stringNumber)