function checkResult(mark) {
  if (mark >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}
let result = checkResult(75);
console.log(result); 
