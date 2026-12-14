/*---------------
=====Numbers=====
---------------*/

const score = 300 // here the data is automatically registered as a Number type (Primitive)
console.log(score)

const balance = new Number(300) // in this case it is made such that system is told the this data is to be a Number
// on a side note this is a Number data type as an Object
console.log(balance)

console.log(balance.toString().length)
// this makes it so that we can find out the number of digits, it also counts the decimal point as an digit
console.log(balance.toFixed(2))  // this specifies the number of decimal places to be shown

const otherNumber = 12593.7896
console.log(otherNumber.toPrecision(3))
// we specify the number of digits to be shown and accordingly it is displayed
// in certain cases it shows the digits and to make up for lost spaces it uses powers of 10 in the form of e+2(10 to power of 2) or such

const hundreds = 1000000
console.log(hundreds.toLocaleString())
// will return the number in the format with commas, can change the location by writing en-US (for US) of en-IN (for India) in the bracket with toLocaleString()

console.log("====================")

/*---------------
======Maths======
---------------*/

console.log(Math) // won't work in here, but instead in the browser console
// Above returns all possible methods that can be applied related to Math

console.log(Math.abs(-4.2)) // this method shows the absolute value of the data inputted

console.log(Math.round(4.4)) // this makes it so that figure is rounded of nearest to the nearest integer
console.log(Math.ceil(4.2)) // this takes the figure and rounds it -up- to the nearest integer (ceil => ceiling/top)
console.log(Math.floor(4.9)) // returns the figure after rounding it -down- to the nearest integer (floor => down/below)

console.log(Math.min(4, 6, 8, 3, 2))
console.log(Math.max(4, 6, 8, 3, 2))
// as we can see they find the maximum and minimum value amongst different collection of values provided

console.log(Math.random()) // gives a random number between 0 and 1
console.log((Math.random()*10)+ 1) // makes it so that the random number is between 1 and 11
// addition of 1 is to make sure that even in the case of 0.0xx it still produces a result like 1.xx rather than 0.xx
console.log(Math.floor((Math.random() * 10) + 1))
// above makes it so that the value is an integer from 1 to 10 at random

const min = 10
const max = 20 // to find a random number between the min and max inputted

console.log(Math.floor(Math.random() * (max - min + 1)) + min)
// Math.random is multiplied by the difference of the max and min and adding 1 to ensure the range is between min and max
// min is added overall to make it so that it is above 10, then it is floored to ensure that it is a integer