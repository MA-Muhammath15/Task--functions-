function calculateBill(units) {
  if (units <= 60) {
    bill = units * 10;
  } else if ( units<= 120) {
    bill =  (units - 60)* 15 + ( 60 * 10);
  } else  {
    bill = (units - 120) * 20 + ( 60 * 10 ) + ( 60 * 15 );

  }
  return bill
}
let unit = calculateBill(61)
console.log( unit); 