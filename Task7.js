function calculateDiscount(price, percentage) {
  let discount = price * percentage / 100;
  return price - discount;
}
let total = calculateDiscount(1000, 10)
console.log( "Total - " + total);