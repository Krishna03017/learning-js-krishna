// Object.create

// Object literals

const mySym = Symbol("key1")

const JsUser = {
    name: "Krishna",
    "full name" : "Krishna Cloudy",
    [mySym] : "mykey1", // When using symbols, make sure to use square brackets, else it's type will be a string and not Symbol
    age : 20,
    location: "Mars",
    email: "lala@gmail.ocd",
    isLoggedIn : false,
    lastLoginDay: ["Friday", "Saturday"]
}

console.log(JsUser)
console.log(JsUser.email) // This is a way to access data from the object but incase with whitespaces in the name, its impractical
console.log(JsUser["full name"]) // This is the more preferred way as it ensures no error will tkae place just in case unlike in the above syntax
console.log(JsUser[mySym])

JsUser["email"] = "lala@outlook.com" // This changes the value of email in the object and then reflects it upon display
// Object.freeze(JsUser) // This now makes it so that no value will be able to change in the object
// This is a permanent effect and no syntax exists to reverse it
// JsUser.name = "error" // Will not work due to the Object.freeze syntax

console.log(JsUser)

// The symbol is automatically identified as we used square brackets, else it would simply be said to be a string

//--Functions--

JsUser.greeting = function(){
    console.log("Hello JS User");
}

// Adds and element of sort we can use

JsUser.greeting2 = function(){
    console.log(`Hello JS User ${this.name}`);
}

//Note to keep in mind that if the function is in the same object, the object's value can be accessed using this.xxxx

console.log(JsUser)
console.log(JsUser.greeting())
console.log(JsUser.greeting2()) // As we are printing the return it gets classified as undefined both times

JsUser.greeting()
JsUser.greeting2() // This is the ideal way to return the function's output