/*
=====================================
=============Conversions==============
=====================================
*/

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

console.log(typeof scoreB);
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

let isLoggedIn = "";
let booleanIsLoggedIn = Boolean(isLoggedIn); // converts data value to boolean
console.log(booleanIsLoggedIn);
console.log(typeof booleanIsLoggedIn);
console.log("=====")

/*
for empty string, null, undefined, 0, NaN => returns false
for any other value => returns true
*/

let someNumber = 45;

console.log(someNumber)
let stringNumber = String(someNumber) // converts to a string value
console.log(stringNumber)
console.log(typeof stringNumber)

// the String() function is used to convert a value to a string.

console.log("*=====*=====*=====*=====*=====*")

/*
=====================================
=============Operations==============
=====================================
*/

let value = 3

let negValue = -value;
console.log(negValue);

// console.log(2+2) // addition
// console.log(2-2) // subtraction
// console.log(2*2) // multiplication
// console.log(2**2) // power
// console.log(2/3) // division
// console.log(2%3) // remainder after division

console.log("=====")

let str1 = "Hello "
let str2 = "All"

str3 = str1 + str2 // concatenation of strings
console.log(str3)

console.log(1 + "2")
console.log("1" + 2)
console.log("1" + "2")
console.log("1" + 2 + 3) // left to right evaluation
console.log(1 + 2 + "3") // if starting with a number it adds till a string comes up then it concatenates the rest of the values
console.log(1 + 2 + "3" + 1 + 2 + "4")

console.log( ((3 + 4) * 5) % 3) // ensure use of parentheses for code readability

console.log("=====")

console.log(true) //returns true
console.log(+true) // converts boolean to number (1 for true and 0 for false)
console.log(+"") // converts string "" to number (0)
console.log(+"2") // converts string "2" to number (2)
// In case of a letters inside the string it will return NaN

//works only as a prefix not as a suffix

console.log("=====")

let num1, num2, num3
num1 = num2 = num3 = 2 + 2

let gameCounter = 100
gameCounter++ // increments the value of gameCounter by 1
// ++gameCounter has the same effect as above
console.log(gameCounter)

// Suffix increment operator (x++) returns the value before incrementing

let x = 3;
const y = x++; // x is 4; y is 3
console.log(x)
console.log(y)

let x2 = 3n; // BigInt type, suffixing with n indicates to JS that it is a BigInt
const y2 = x2++; // x2 is 4n; y2 is 3n
console.log(x2)
console.log(y2)

// Prefix increment operator (++x) returns the value after incrementing

let x3 = 3;
const y3 = ++x3; // x is 4; y is 4
console.log(x3)
console.log(y3)

let x4 = 3n; // BigInt type
const y4 = ++x4; // x4 is 4n; y4 is 4n
console.log(x4)
console.log(y4)

// let gameCounter = 100
// gameCounter++ // increments the value of gameCounter by 1
// // ++gameCounter has the same effect as above
// console.log(gameCounter)

// // Suffix decrement operator (x--) returns the value before decrementing

// let x = 3;
// const y = x--; // x is 2; y is 3
// console.log(x)
// console.log(y)

// let x2 = 3n; // BigInt type, suffixing with n indicates to JS that it is a BigInt
// const y2 = x2--; // x2 is 2n; y2 is 3n
// console.log(x2)
// console.log(y2)

// // Prefix decrement operator (--x) returns the value after decrementing

// let x3 = 3;
// const y3 = --x3; // x is 2; y is 2
// console.log(x3)
// console.log(y3)

// let x4 = 3n; // BigInt type
// const y4 = --x4; // x4 is 2n; y4 is 2n
// console.log(x4)
// console.log(y4)

console.log("*=====*=====*=====*=====*=====*")