const accountId = 169144
let accountEmail = "ktn4@google.com" //cannot be reassigned because it is declared with let
var accountPassword = "12345" // can be reassigned because it is declared with var
accountCity = "Jaipur"
let accountState // will return undefined in the table

// const accountId = 2 // won't work because const is immutable
accountCity = "Mumbai" // will work because accountCity is a global variable and can be reassigned

/* 
console.log(accountId)
console.log(accountEmail)
console.log(accountPassword)
console.log(accountCity) 
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])