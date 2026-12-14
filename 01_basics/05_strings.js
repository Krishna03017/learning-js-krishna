const name = "Krishna"
const repoCount = 12

// console.log(name + " has " + repoCount + " GitHub repositories") // this is very inefficient

console.log(`Hello, my name is ${name} and I have ${repoCount} GitHub repositories`)
// this is called string interpolation, makes it easy to concentate and is efficient

const gameName = new String('ktn4cloudy') // this makes it so that a String object is created instead of a primitive string

console.log(gameName[0]) // gives the first character of the string gameName
console.log(gameName.__proto__) // only works in console in the web browser
// the above command in the browser console will show you all the methods that can be used on a string object

console.log(gameName.length)
console.log(gameName.toUpperCase()) // converts the string to uppercase (all of it)
console.log(gameName.charAt(3)) // returns the character at the index mentioned
console.log(gameName.indexOf('t')) // returns the index of where the character is at tye first instance

const newString = gameName.substring( 0, 4 ) // returns the substring from index 0 to index 3 (not including index 4)
console.log(newString)

const anotherString = gameName.slice( 0, 4 ) // returns the substring from index 0 to index 3 (not including index 4)
console.log(anotherString)

// alternatively we could have also written (-10 , -7) instead of (0, 4) in the above slice method, as it will also give the same result
// the index in the normal way generally starts from 0 but when we use reverse index (negative) it counts from -1 instead of -0

const newStringOne = "    huang      "
console.log(newStringOne)
console.log(newStringOne.trim()) // removes the extra spaces at the start and end of the string

// trimStart() and trimEnd() are also available to remove spaces from the start and end of the string respectively
// trimStart and trimLeft are the same, trimEnd and trimRight are the same

const url = "https://www.ktn4cloudy.com/page1%20hai%20ye"

// console.log(url.replace("%20", "-")) // replaces the first occurrence of %20 with - in the string
console.log(url.replaceAll("%20", "-")) // replaces all occurrences of %20 with - in the string

console.log(url.includes('ktn4cloudy')) // returns true if the string contains the substring mentioned, else returns false

// const gameName = new String('ktn4cloudy') from -- line 7 --

console.log(gameName.split('4')); 
// the string gets divided into parts and the split element in this case is inputted as 4 so we get 'ktn' and 'cloudy'