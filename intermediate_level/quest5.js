
let arr = [1,2,3,4,5,6,7];
let k = 2;

function reverseArr(i,j,arr){
  while(i<j){
    [arr[i] , arr[j]] = [arr[j] , arr[i]];
    i++;
    j--;
  }
}

reverseArr(0,arr.length-1,arr);
reverseArr(0,k-1,arr);
reverseArr(k,arr.length-1,arr);

console.log("after k rotation :" , arr);