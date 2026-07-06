let arr = [1 , 2 , 4 , 5 ,6 , 7 , 8 , 9];
let n = arr.length+1;

function findMissingVal(arr , n){
  let sum = arr.reduce((acc , curr)=>acc+=curr , 0);
  let total = (n*(n+1))/2;

  return total - sum;
}
console.log("missing value of 1 to n is :" , findMissingVal(arr , n));