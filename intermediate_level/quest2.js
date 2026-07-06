let arr = [1, 3, 5, 5, 6];

let newArr = [...new Set(arr)];

console.log(newArr);

function removeDuplicates(arr) {
  if (arr.length === 0) return 0;
  let j = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[j]) {
      j++;
      arr[j] = arr[i];
    }
  }
  return j + 1;
}

let newLength = removeDuplicates(arr);
arr.length = newLength;
console.log(arr);
// console.log(arr.slice(0, newLength));

let arr2 = [4 ,5 ,2, 6];
console.log(arr2.sort((a,b)=>a-b));


// sorted array => 2 pointer  o(n)
// unsorted array => set      o(n)
// no set but unsorted => sort + 2 pointer o(nlogn)
// Unsorted + no Set + no sorting  =>  Nested loops (O(n²)) ✅
