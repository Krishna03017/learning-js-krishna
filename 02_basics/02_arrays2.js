const marvelHeroes = ["Captain America", "Iron Man", "Thor"]
const dcHeroes = ["Superman", "Batman", "Flash"]

marvelHeroes.push(dcHeroes)
console.log(marvelHeroes) // This commands adds the element menitioned as a single element to the end of the array

console.log((marvelHeroes[3][1])) // This is used for return of an element from the array inside the array

marvelHeroes.pop()

console.log(marvelHeroes)
console.log(dcHeroes)

const allHeroes = marvelHeroes.concat(dcHeroes) // returns a new array that has all the elements of both the array without disturbing the original array

console.log(allHeroes)

console.log("==========")

const newAllHeroes = [...marvelHeroes, ...dcHeroes] // Puts all the elements in one array without disturbing the original arrays

console.log(newAllHeroes)

const anotherArray = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
console.log(anotherArray)

const newAnotherArray = anotherArray.flat(Infinity) // Spreads out all the element of arrays no matter how many layers it is inside
console.log(newAnotherArray)

console.log(Array.isArray("Humpty")) // Checks whether an object is an array or not
console.log(Array.from("Humpty")) // Converts it into an array
console.log(Array.from({name : "Krishna"})) // Shows an empty array due to improper input for creation of array

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)) // Makes it so that the score's value are relfected in the array