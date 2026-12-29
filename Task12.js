function calculateFactorial(number) {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result = result * i;
  }
  return result;
}
let number = calculateFactorial(5);
console.log( number ); 