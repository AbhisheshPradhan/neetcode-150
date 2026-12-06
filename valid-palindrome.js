function isPalindrome(s) {
  let left = 0,
    right = s.length - 1;

  while (left < right) {
    while (left < right && /[^a-zA-Z0-9]/.test(s[left])) {
      left++;
    }

    while (left < right && /[^a-zA-Z0-9]/.test(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() != s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("Was it a car or a cat I saw?"));

console.log(isPalindrome("No lemon, no melon"));
