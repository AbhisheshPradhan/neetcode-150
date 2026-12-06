function lengthOfLongestSubstring(s) {
  let left = 0;
  let maxLength = 0;
  let set = new Set();

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLength = Math.max(maxLength, set.size);
  }

  return maxLength;
}

// Output; 3;
console.log(lengthOfLongestSubstring("zxyzxyz"));

// // Output: 1
console.log(lengthOfLongestSubstring("xxxx"));

// // Output: 3
console.log(lengthOfLongestSubstring("pwwkew"));

// // Output: 2
console.log(lengthOfLongestSubstring("aab"));

// Output: 3
console.log(lengthOfLongestSubstring("dvdf"));

// Output: 1
console.log(lengthOfLongestSubstring("bbbb"));
