let arr = [4 , 5  ,2 , 6];

function findSecondLargest(arr){
  let firstLargest = -Infinity;
  let secondLargest = -Infinity;
  for(let i = 1 ; i<arr.length ; i++){
    if(arr[i] > firstLargest){
      secondLargest = firstLargest;
      firstLargest = arr[i];
    }else if(arr[i] > secondLargest && arr[i] !== firstLargest){
       secondLargest = arr[i];
    }
  }
  return [firstLargest , secondLargest];
}

let [firstLargest , secondLargest] = findSecondLargest(arr);

console.log("first largest in the array is :" , firstLargest);
console.log("second largest in the array is :" , secondLargest);