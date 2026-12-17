//if I write a data type here that would be said to be of the global scope

// {} is used to define a local scope generally except in the case of objects, the contents inside is called the scope
let a = 100
if (true) {
    let a = 10
    const b = 20
    var c = 30
    console.log("Inner:", a)
}

// If a variable is assigned inside of the scope then it can not be used outside the scope, but in the case of data assignment using var, it works outside the scope
// So we will ignore var

console.log(a)
// console.log(b)
// console.log(c)

function one(){
    
    const username = "krishna"

    function two(){
        const website = "focumon"
        console.log(username); // This will work since we are still currently inside of function 1
        console.log(website) // This will work since we are still currently inside of function 2
    }
    // console.log(website) 
    // Above will cause an error since we are not inside of function 2 but rather outside of it (regardless of where we are respect to function one)

    two()
}

one()

if (true) {
    const username = 'krishna'
    if (username === 'krishna'){
        const website = 'monkeytype'
        console.log(username + website)
    }
    // console.log(website)
}

// console.log(username)

console.log("====================")

addOne(4) // this will not cause and error, and will return the right output

function addOne(num){
    return num + 1
}

console.log(addOne(5))

// addTwo(5) // This will cause and error as the way it was declared was through assigning it as a variable
// Due to hoisting reason such things occur

const addTwo = function(num){ // this is also a function but can also be called an expression
    return num + 2
}

console.log(addTwo(5))