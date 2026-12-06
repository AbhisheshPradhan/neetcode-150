function longestConsecutive(nums) {
  const set = new Set(nums);

  let longestCount = 0;

  for (let num of nums) {
    let currentCount = 0;
    let left = num - 1;
    let right = num + 1;

    // count current item
    currentCount++;
    set.delete(num);

    // count backwards
    while (set.has(left)) {
      set.delete(left);
      currentCount++;
      left--;
    }

    // count forwards
    while (set.has(right)) {
      set.delete(right);
      currentCount++;
      right++;
    }

    if (currentCount > longestCount) {
      longestCount = currentCount;
    }
  }

  return longestCount;
}

console.log(longestConsecutive([2, 20, 4, 10, 3, 4, 5]));
