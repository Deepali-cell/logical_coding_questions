let str = "leetcode";


function findFirstNonRepChar(str){
  let mp = new Map();
  for(let i = 0 ; i<str.length ; i++){
    mp.set(str[i] , (mp.get(str[i]) || 0) + 1);
  }
  for(let ch of str){
    if(mp.get(ch) === 1) return ch;
  }
  return null;
}


let ans = findFirstNonRepChar(str);

console.log("first non repeating character is :" , ans);