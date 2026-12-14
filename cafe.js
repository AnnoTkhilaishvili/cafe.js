// cafe order
console.log('Corner Cafe ' + 'is open')
const cafeName = "Corner Cafe"
const customerName = "Nino"
const orderedDrink = "Latte"
const customerPhone = "597021386"
let cupCounts = 1
let orderPrice = 6
let orderPayed = false
let tableNumber = 4
console.log("Cafe: " + cafeName)
console.log("Customer: " + customerName)
console.log("Order: " + cupCounts + " x " + orderedDrink)
console.log("Price: " + orderPrice + " GEL")
console.log("Paid: " + orderPayed)

console.log( "customerName: " + `${typeof customerName}`)
console.log("cupCounts: " + `${typeof cupCounts}`)
console.log("orderPayed: " + `${typeof orderPayed}`)
console.log("customerPhone: " + `${typeof customerPhone}`)
console.log("tableNumber: " + `${typeof tableNumber}`)

console.log( `Customer: ${customerName}`)
console.log(`Order: ${cupCounts} x ${orderedDrink}`)
console.log(`Total: ${orderPrice} GEL`)
console.log(`Paid: ${orderPayed}`)
const orderLine = `Order: ${cupCounts} X ${orderedDrink}`
// Nino ordered one more cup and paid for the order
cupCounts = cupCounts + 1
orderPrice = orderPrice + 6
orderPayed = true

console.log("--- after changes ---")
console.log(`Order: ${cupCounts} x ${orderedDrink}`)
console.log(`Total: ${orderPrice} GEL`)
console.log(`Paid: ${orderPayed}`)

console.log(`
    ===============================
              ${cafeName}
    ===============================
    Customer:  ${customerName}
    Order:     ${cupCounts} x ${orderedDrink}
    Total:     ${orderPrice} GEL
    Paid:      ${orderPayed}`)

console.log(orderLine)
