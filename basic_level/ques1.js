let str = "hello world";

function reverseStr(str){
  let i = 0 ;
  let j = str.length-1;
  let arr = str.split("");
  while(i<j){
    [arr[i] , arr[j]] = [arr[j] , arr[i]];
    i++;
    j--;
  }
  return arr.join("");
}

let ans = reverseStr(str);
console.log("reverse string :" , ans);