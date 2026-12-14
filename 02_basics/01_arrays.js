// Arrays

// When creating copies of an array it goes with shallow copies meaning that the reference will be the same as the original array

const myArr = [1, 2, 3, 4, 5] // square brackets are used to make arrays
const myHeroes = ["SpiderMan", "Deadpool"]

console.log(myArr)
console.log(myHeroes[1]) // returns the data at that particular index in the array

const myArr2 = new Array(1, 2, 3, 4) // here the array is created through mentioning it's data type
console.log(myArr2)

/*
When creating an array it is generally preferred that one uses the earlier method as it is more reliable because 
when dealing with single element array the 2nd method simply creates an empty array of that length if a number is involved
2nd method is generally used when creating an empty array of a certain length, like below
    const exArr = new Array(6)
this will create an empty array of length 6 as oppposed to the below code which creates and array with a single element 6
    const exArr = [6]
*/

// Array Methods

myArr.push(6) // This adds the element 6 at the end of the array
console.log(myArr)

myArr.push(7) // This adds the element 7 at the end of the array
console.log(myArr)
myArr.pop() // This removes the element at the end of the array
console.log(myArr)

myArr.unshift(-1) // This adds the element to the start of the array
// Above is generally avoided, as in practical use with arrays having thousand of elements it is impractical to shift all the elements
console.log(myArr)

myArr.shift() // This removes the first element of the array
console.log(myArr)

console.log(myArr.includes(3)) // This checks whether the array has the element mentioned in the brackets
console.log(myArr.indexOf(2)) // This gives the element present at that index, if the index doesn't exist it return -1

const newArr = myArr.join() // This converts the array into a string

console.log(myArr)
console.log(newArr)
console.log(typeof newArr) // Will return as string as it has been converted

console.log("A", myArr)

const myn1 = myArr.slice(1, 3) // Accesses part of the array without disturbing the array
console.log(myn1)
console.log("B", myArr)

const myn2 = myArr.splice(2, 3) // Cuts of a section from the array to create a new array
// The syntax involves putting the first element's index and then the number of elements, rather than a range with last index.
console.log(myn2)
console.log("C", myArr)