let arr = [2 , 3 , 0 , 1 , 0 , 4];

function moveZeros(arr){
  let j = 0;
  for(let i = 0 ; i<arr.length ; i++){
    if(arr[i] !== 0){
      [arr[i] , arr[j]] = [arr[j] , arr[i]];
      j++;
    }
  }
}

moveZeros(arr);
console.log(arr);