let height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];

function findTrapWater(height) {
  let l = 0;
  let r = height.length - 1;
  let leftMax = -Infinity;
  let rightMax = -Infinity;
  let totalWater = 0;
  while (l < r) {
    leftMax = Math.max(leftMax, height[l]);
    rightMax = Math.max(rightMax, height[r]);
    if (leftMax < rightMax) {
      totalWater += leftMax - height[l];
      l++;
    } else {
      totalWater += rightMax - height[r];
      r--;
    }
  }
  return totalWater;
}
console.log(findTrapWater(height));
