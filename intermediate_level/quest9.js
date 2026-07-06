let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5];

function findIntersectionEl(arr1 , arr2){
  let set = new Set();

  for(let i = 0 ; i<arr1.length ; i++){
    set.add(arr1[i]);
  }

  let ans = [];
  for(let i = 0; i<arr2.length ; i++){
    if(set.has(arr2[i])) ans.push(arr2[i]);
  }

  return ans;
}

console.log(findIntersectionEl(arr1 , arr2));