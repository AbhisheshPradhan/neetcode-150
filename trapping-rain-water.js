function trap(height) {
  const n = height.length;
  const maxLeft = new Array(n).fill(0);
  const maxRight = new Array(n).fill(0);

  for (let i = 1; i < n; i++) {
    maxLeft[i] = Math.max(maxLeft[i - 1], height[i - 1]);
  }
  for (let i = n - 2; i >= 0; i--) {
    maxRight[i] = Math.max(maxRight[i + 1], height[i + 1]);
  }

  let total = 0;
  for (let i = 0; i < n; i++) {
    total += Math.max(0, Math.min(maxLeft[i], maxRight[i]) - height[i]);
  }
  return total;
}

// Output: 9
console.log(trap([0, 2, 0, 3, 1, 0, 1, 3, 2, 1]));
// console.log(trap([3, 0, 3]));
// console.log(trap([4, 0, 0, 4]));
// console.log(trap([4, 2, 0, 4]));
// console.log(trap([4, 2, 0, 4, 0]));
