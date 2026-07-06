let str1 = "race";
let str2 = "care";


function isAnagram(str1 , str2){
  let mp = new Map();
  
  if(str1.length !== str2.length) return false;

  for(let i = 0 ; i<str1.length ; i++){
    mp.set(str1[i] , (mp.get(str1[i]) || 0) + 1);
    mp.set(str2[i] , (mp.get(str2[i]) || 0) - 1);
  }

  for(let [key , val] of mp){
    if(val !== 0) return false;
  }
  return true;
}

if(isAnagram(str1 , str2)){
  console.log("it is anagram");
}else{
  console.log("it is not anagram");
}