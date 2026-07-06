let str = "hello world";
let freq = {};

function countFreq(str , freq){
  for(let i = 0 ; i<str.length ; i++){
    freq[str[i]] = (freq[str[i]] || 0) + 1;
  }
}

countFreq(str , freq);

for(let key in freq){
  console.log(`freq of ${key} is ${freq[key]}`);
}