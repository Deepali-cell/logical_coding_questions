let nums = [-1, 0, 1, 2, -1, -4];
let target = 0;

function solve(nums, target) {
  let ans = [];
  let n = nums.length;
  nums.sort((a, b) => a - b);
  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) {
      continue;
    }
    // for (let j = i + 1; j < n - 1; j++) {
    //   if (j > i + 1 && nums[j] === nums[j - 1]) {
    //     continue;
    //   }
    //   for (let k = j + 1; k < n; k++) {
    //     if (k > j + 1 && nums[k] === nums[k - 1]) {
    //       continue;
    //     }
    //     if (nums[i] + nums[j] + nums[k] === target) {
    //       ans.push([nums[i], nums[j], nums[k]]);
    //     }
    //   }
    // }
    let l = i + 1;
    let r = n - 1;
    while (l < r) {
      let sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        ans.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) l++;
        while (l < r && nums[r] === nums[r + 1]) r--;
      } else if (sum < 0) {
        l++;
      } else {
        r--;
      }
    }
  }
  return ans;
}

let ans = solve(nums, target);

console.log(ans);
