console.log(2 > 1)
console.log(2 < 1)
console.log(2 == 1)
console.log(2 != 1)
console.log(2 >= 1)
console.log(2 <= 1)

console.log("=====")

console.log("2" > 1) // compares string "2" with number 1, JS converts the string to a number and then compares
console.log("02" > 1) // leading 0 is ignored in the comparison

console.log("=====")

console.log(null > 0) // did not convert null to number
console.log(null == 0) // did not convert null to number
console.log(null >= 0) // converted null to number 0 and then compared

// Above is why it is generally avoided to use comparisons between different data types as they can be unpredictable

console.log("=====")

console.log(undefined > 0) 
console.log(undefined == 0) 
console.log(undefined < 0)
console.log(undefined >= 0) // did not convert undefined to a number in any of the cases, so all comparisons return false

console.log("=====")

console.log("2" == 2)
// converts string "2" to number 2 and then compares
console.log("2" === 2)
// does not convert the string to number as it is also checking if they are the same data type