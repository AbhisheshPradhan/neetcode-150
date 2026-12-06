function twoSum(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    let sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1];
    } else if (sum < target) {
      left++;
    } else if (sum > target) {
      right--;
    }
  }

  return [];
}

console.log(twoSum([1, 2, 3, 4], 7)); // returns [1,2]

// constraints: use O(1) space

// Idea the target has to be equal to sum of TWO numbers in numbers
// numbers can have negatives too

// so what we can do is start from left and start from right
// if sum of both is not equal to target
// it means we're higher or lower than the target?
// but since it is non decreasing order

// can we just start from left and start from right

// so initially we will always be most likely greater than target
// hence we move the left pointer up and the right pointer is still waiting

// if target then becomes greater than the sum then we have to move the right pointer down
// I'm thinking why not move the pointers from the middle?
// as most of the cases we will just be moving the left pointer at the beginning.
// simple solution is just moving from the ends
// later optimisation we can do it try to guess to get closer to the target
// since we know its a sorted list
// e.g. is lets say numbers are 1-100 and target is 50
// we start from 1 and 100
// so we know we have to do lot of loops so we could do is guess lower since 100 is higher
// but lets do the first solution first.
