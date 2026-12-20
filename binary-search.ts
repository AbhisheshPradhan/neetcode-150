function search(nums: number[], target: number): number {
  let start = 0;
  let end = nums.length - 1;

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (target == nums[mid]) {
      return mid;
    } else if (target < nums[mid]) {
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }

  return -1;
}

console.log(search([-1, 0, 2, 4, 6, 8], 4));
console.log(search([-1, 0, 2, 4, 6, 8], 3));

// mid, start, end
// mid = (start - end ) / 2 //floored
// we check if the target is the mid nums
// if true, we found it
// else we check if its less than mid
// if its less we move the end to mid and re-run again
// else we move start to mid and calculate mid and re-run again
