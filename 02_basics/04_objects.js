// const tinderUser = new Object() // This is a non-singleton object

const forestUser = {} // This is a singleton object

forestUser.id = "123abc"
forestUser.name = "Cloudy"
forestUser.isLoggedIn = true

console.log(forestUser);

const focusUser = {
    email: "random@email.com",
    fullname: {
        userfullname: {
            firstname: "krishna",
            lastname: "cloudy"
        }
    }
}

// console.log(focusUser)
// console.log(focusUser.fullname)
// console.log(focusUser.fullname.userfullname)
console.log(focusUser.fullname.userfullname.firstname)
// This is the way for accessing nested objects

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3 = {obj1, obj2} // Impractical way
const obj3 = Object.assign({}, obj1, obj2) // It would work the same without the empty object, but it is good practice to do so
// The first object is always the target object that is why it is kept to be an empty Object
console.log(obj3)

const obj4 = {...obj1, ...obj2} // Much more widely used method (spread)
console.log(obj4)

const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

console.log(users[1].email) // Used for extracting a key's value from an object inside an array

console.log("====================")

console.log(forestUser)

console.log(Object.keys(forestUser)) // Shows the data of each without their values
console.log(Object.values(forestUser)) // Shows only the values
console.log(Object.entries(forestUser)) // Shows both the values and data/keys

console.log(forestUser.hasOwnProperty('isLoggedIn')) // Checks  whether the object has a particular key/property

const course = {
    coursename: "JS with chai",
    price: "999",
    courseInstructor: "Dolly Chaiwala"
}

const {courseInstructor: instructor} = course

console.log(course.courseInstructor)
console.log(instructor)

// {
//     "name": "Krishna",
//     "courseName": "JS with chai",
//     "price": "free"
// }
// Basically the same as an object but JSON do not have names
// JSON can also be made using array instead of objects

[
    {},
    {},
    {}
]