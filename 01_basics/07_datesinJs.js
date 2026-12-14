// Dates

let myDate = new Date() // Date type assigned to myDate
console.log(myDate.toString()) // shows something like [Fri Dec 11 2026 15:53:24 GMT+0530 (India Standard Time)]
console.log(myDate.toDateString())
// gives date in format (Day Month Date YYYY) day and month is 3 lettered and date is numeric like 12, 25 or such
console.log(myDate.toLocaleString()) // gives date and time in format as (dd/mm/yyy, hh:min:ss am/pm)

console.log(typeof myDate) // here the myDate is an object

console.log("==============================")

let myCreatedDate = new Date(2007, 1, 10, 13, 42, 12)
// The set the date for myCreatedDate to be 10th Feb 2007, the months satrt from 0, so for Jan it is 0, for Feb it's 1, May is 4
// formatting is year, month, date, hour(24-hour), minutes, seconds
// we can also do let myCreatedDate = new Date("02-10-2007") or ("2007-02-10") for February 10th 2007
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()

console.log(Math.floor(myTimeStamp/1000)) //converting to seconds from ms
console.log(Math.floor(myCreatedDate.getTime()/1000)) //converting to seconds from ms

let newDate = new Date()
console.log(newDate)
console.log(newDate.getMonth() + 1) // gives the month (in numeric form)
console.log(newDate.getDay()); // gives the day (in numeric form)

console.log(newDate.toLocaleString('default', {
    weekday: "long" // gives the weekday in textual format --full form--
}))
