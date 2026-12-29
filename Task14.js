function calculateGrade(mark) {
  if (mark >= 75) {
    grate = "A";
  } else if (mark >= 65) {
    grate = "B";
  } else if (mark >= 55) {
    grate = "C";
  } else if (mark >= 35) {
    grate = "S";
  } else {
    grate = "F";
  }
  return grate
}
let marks = calculateGrade(40);
console.log( marks);
