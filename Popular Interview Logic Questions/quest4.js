// let height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
let height = [1, 1];

function findMostWater(height) {
  let maxWater = 0;
  let l = 0;
  let r = height.length - 1;
  while (l < r) {
    let water = Math.min(height[l], height[r]) * (r - l);
    maxWater = Math.max(maxWater, water);
    height[l] < height[r] ? l++ : r--;
  }
  return maxWater;
}

console.log(findMostWater(height));
