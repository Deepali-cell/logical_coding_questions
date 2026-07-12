let nums = [2, 7, 11, 15];
let target = 11;

// sorted

// function isFound(nums, target) {
//   let l = 0;
//   let r = nums.length - 1;
//   while (l < r) {
//     let mid = Math.floor(l + (r - l) / 2);

//     if (nums[mid] === target) {
//       return true;
//     } else if (nums[mid] < target) {
//       l = mid + 1;
//     } else {
//       r = mid - 1;
//     }
//   }
//   return false;
// }

// not sorted
function isFound(nums, target) {
  let mp = new Map();

  for (let i = 0; i < nums.length; i++) {
    let find = target - nums[i];
    if (mp.has(find)) {
      return true;
    } else {
      mp.set(nums[i], i);
    }
  }
}
if (isFound(nums, target)) {
  console.log("target found successfully");
} else {
  console.log("target not found");
}
