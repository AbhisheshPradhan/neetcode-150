function productExceptSelf(nums) {
  let zeroCount = 0;

  let multipleAll = nums.reduce((acc, num) => {
    if (num === 0) {
      zeroCount++;
      return acc;
    }

    return (acc *= num);
  }, 1);

  return nums.map((num) => {
    if (zeroCount > 1) {
      return 0;
    }

    if (zeroCount === 1) {
      if (num !== 0) {
        return 0;
      }

      if (num === 0) {
        return multipleAll;
      }
    }

    return multipleAll / num;
  });
}

// multiply everything then create new array and map dividing by that num

console.log(productExceptSelf([-1, 0, 1, 2, 3]));
