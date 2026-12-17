function sayMyName(){
    console.log("K")
    console.log("R")
    console.log("I")
    console.log("S")
    console.log("H")
    console.log("N")
    console.log("A")
}

sayMyName()
// now instead of repeating the same thing over and over again we can simply use the function assigned to perform it's respective task

console.log("==========")

function addTwoNumbers(number1, number2){ //numbers mention here are called parameters
    console.log(number1 + number2)
}
// Ideally there would also be a checker to confirm the inputted numbers are in fact Numbers

addTwoNumbers(3, 4) // works as intended, the values that are inputted here are called arguments
addTwoNumbers(3, "4") // returns their string addtion 34
addTwoNumbers("3", "4") // returns their string addition 34
addTwoNumbers(3, ) // returns NaN (Not a Number)
addTwoNumbers(3, null) // returns 3
addTwoNumbers(3, undefined) // returns NaN

console.log(typeof addTwoNumbers(3, 5)) // this will return as undefined since in the function we are simply printing the result

console.log("==========")

function add2Numbers(num1, num2){
    // let result = num1 + num2
    // return result
    return num1 + num2
}

const result = add2Numbers(3, 5)
console.log("Result: ", result)

console.log("==========")

function loginUserMessage(username){
    return `${username} just logged in`
}

function loginMessage(username = "unknown"){ // this is how one sets a default value, in the case where a value isnt entered the deafult is used in it's place 
    if(username === undefined){
        console.log("Please enter a username")
        return
    }
    return`${username} just logged in`
}

console.log(loginUserMessage("krishna"))
console.log(loginUserMessage()) // this returns --undefined just logged in--

console.log(loginMessage("kanu")) // Since a valule is entered it will overwrite the default
console.log(loginMessage())

console.log("====================")

function calculateCartPrice(val1, val2, ...num1){
    return num1
}

console.log(calculateCartPrice(200, 300, 500, 2000))

console.log("====================")

const user = {
    username: "krishna",
    price: 99
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}

handleObject(user)