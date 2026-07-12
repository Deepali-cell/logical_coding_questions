let n = 5;

function printPattern(n) {
  let prev = [];

  for (let i = 0; i < n; i++) {
    let row = "";

    // spaces
    for (let j = n - i - 1; j >= 0; j--) {
      row += " ";
    }

    let curr = [];

    for (let k = 0; k <= i; k++) {

      if (k === 0 || k === i) {
        curr.push(1);
      } else {
        curr.push(prev[k - 1] + prev[k]);
      }

      row += curr[k] + " ";
    }

    console.log(row);

    prev = curr;
  }
}

printPattern(n);