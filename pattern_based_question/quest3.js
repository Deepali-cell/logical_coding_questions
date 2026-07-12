let n = 5;

function printPattern(n) {
  let count = 1;
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += count + " ";
      count++;
    }
    console.log(row);
  }
}

printPattern(n);
