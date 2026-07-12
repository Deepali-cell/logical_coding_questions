let n = 4;

function printPattern(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = n - i - 1; j >= 0; j--) {
      row += " ";
    }
    for (let k = 0; k < 2 * i + 1; k++) {
      row += "*";
    }
    console.log(row);
  }
  for (let i = n - 2; i >= 0; i--) {
    let row = "";
    for (let j = n - i - 1; j >= 0; j--) {
      row += " ";
    }
    for (let k = 0; k < 2 * i + 1; k++) {
      row += "*";
    }
    console.log(row);
  }
}
printPattern(n);
