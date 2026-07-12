let nums = [1, 2, 3, 4];

function findArrayExceptSelf(nums) {
  let ans = new Array(nums.length).fill(1);

  for (let i = 1; i < nums.length; i++) {
    ans[i] = ans[i - 1] * nums[i - 1];
  }
  let suffix = nums[nums.length-1];

  for (let i = nums.length - 2; i >= 0; i--) {
    ans[i]  *= suffix;
    suffix *= nums[i];
  }

  return ans;
}

let ans = findArrayExceptSelf(nums);

console.log(ans);
