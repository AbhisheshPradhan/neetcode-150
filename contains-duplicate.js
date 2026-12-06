function hasDuplicate(nums) {
  let set = new Set();

  for (const n of nums) {
    if (!set.has(n)) {
      set.add(n);
    } else {
      return true;
    }
  }

  return false;
}

console.assert(hasDuplicate([1, 2, 3, 3]) === true, "expected true");
console.assert(hasDuplicate([1, 2, 3, 4]) === false, "expected false");
