function maxArea(heights) {
  let left = 0,
    right = heights.length - 1;
  let maxArea = 0;

  while (left < right) {
    let area = Math.min(heights[left], heights[right]) * (right - left);

    if (area > maxArea) {
      maxArea = area;
    }

    if (heights[left] > heights[right]) {
      right--;
    } else {
      left++;
    }
  }

  return maxArea;
}

// Output: 36
console.log(maxArea([1, 7, 2, 5, 4, 7, 3, 6]));

// Output: 4
console.log(maxArea([2, 2, 2]));
