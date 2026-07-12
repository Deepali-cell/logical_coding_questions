let str = "abcabcbb";

function findLongestSub(str) {
  let maxLength = 0;
  let mp = new Map();
  let left = 0;

  for (let i = 0; i < str.length; i++) {
    // shrink
    while (mp.has(str[i])) {
      mp.set(str[left], (mp.get(str[left]) || 0) - 1);
      if (mp.get(str[left]) === 0) {
        mp.delete(str[left]);
      }
      left++;
    }
    // expand
    mp.set(str[i], (mp.get(str[i]) || 0) + 1);
    maxLength = Math.max(maxLength, i - left + 1);
  }
  return maxLength;
}
let ans = findLongestSub(str);

console.log(ans);
