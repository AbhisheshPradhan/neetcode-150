function threeSum(nums) {
  const triplets = [];
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length - 2; i++) {
    // Skip a repeated value for i: it would find the same triplets again
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    // Optional early exit: smallest value is positive, so no sum can be 0
    if (nums[i] > 0) break;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      // Recompute every iteration so it's never stale
      const sum = nums[i] + nums[left] + nums[right];

      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        // Record the match FIRST, then skip duplicates
        triplets.push([nums[i], nums[left], nums[right]]);

        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;

        // Step past the last copy of each value just used
        left++;
        right--;
      }
    }
  }

  return triplets;
}

console.log(threeSum([-1, -1, 0, 1, 2, -1, -4])); // [[-1,-1,2],[-1,0,1]]

console.log(threeSum([0, 0, 0, 0])); // [[0,0,0]]
