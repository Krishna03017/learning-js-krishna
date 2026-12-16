// gem test

const aSym = Symbol("batchTag")

const storeMeta = {}

storeMeta.storeName = new String("JSK")
storeMeta.createdAt = new Date("10-02-2010")
storeMeta.branchCode = 12345
storeMeta[aSym] = "59AC12"

console.log(storeMeta)

const inventory = [
    {
        id: 1,
        name: "bread",
        price: Number((25.99).toFixed(2)),
        inStock: true
    },
    {
        id: 2,
        name: "milk",
        price: Math.floor(12.49),
        inStock: false
    },
    {
        id: 3,
        name: "PB&J",
        price: Math.round(15.99),
        inStock: true
    }
]

console.log(inventory)