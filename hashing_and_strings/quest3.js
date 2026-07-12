let strs = ["eat", "tea", "tan", "ate", "nat", "bat"];

// tc ✅ O(n × k log k)
// sc ✅ O(n*k)

// function groupAnagram(strs){
//   let mp = new Map();
//   for(let i = 0 ; i<strs.length ; i++){
//     let str = strs[i];
//     str = str.split("").sort().join("");
//     if(mp.has(str)){
//       mp.get(str).push(strs[i]);
//     }else{
//       mp.set(str , [strs[i]]);
//     }
//   }

//   let ans = [];
//   for(let [key , val] of mp){
//     ans.push(val);
//   }
//   return ans;
// }

// tc O(n × k)
// sc O(n × k)
function groupAnagram(strs) {
  let mp = new Map();
  for (let i = 0; i < strs.length; i++) {
    let freq = new Array(26).fill(0);

    for (let ch of strs[i]) {
      let idx = ch.charCodeAt(0) - "a".charCodeAt(0);
      freq[idx]++;
    }
    let key = freq.join("#");

    if (mp.has(key)) {
      mp.get(key).push(strs[i]);
    } else {
      mp.set(key, [strs[i]]);
    }
  }

  return [...mp.values()];
}

let ans = groupAnagram(strs);
console.log(ans);
