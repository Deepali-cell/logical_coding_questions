let str = "programming";

// Frequency Array	O(n)	O(1)	Sirf a-z ya fixed character set
// Map	O(n)	O(n)	General strings (Unicode, symbols, digits, etc.)

function findDuplicateCharacters(str) {
  let freq = new Array(26).fill(0);
  for (let ch of str) {
    let index = ch.charCodeAt(0) - "a".charCodeAt(0);
    freq[index]++;
  }
  let ans = [];
  for (let i = 0; i < 26; i++) {
    if (freq[i] > 1) {
      let ch = String.fromCharCode(i + "a".charCodeAt(0));
      ans.push(ch);
    }
  }
  return ans;
}

let ans = findDuplicateCharacters(str);
console.log(ans);
