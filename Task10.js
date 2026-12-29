function checkEligibility(age) {
  if (age >= 18) {
    return "Eligible to Vote";
  } else {
    return "Not Eligible";
  }
}
let age = checkEligibility(20);
console.log(age );