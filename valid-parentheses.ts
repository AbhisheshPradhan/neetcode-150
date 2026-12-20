function isValid(s: string): boolean {
  let parenthesis = [];

  if (s.length < 2) return false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] == "(" || s[i] == "{" || s[i] == "[") {
      parenthesis.push(s[i]);
    } else if (s[i] == ")" && parenthesis.pop() != "(") {
      return false;
    } else if (s[i] == "}" && parenthesis.pop() != "{") {
      return false;
    } else if (s[i] == "]" && parenthesis.pop() != "[") {
      return false;
    }
  }

  return parenthesis.length == 0 ? true : false;
}

console.log(isValid(")))))")); // false
console.log(isValid("[(}")); // false
console.log(isValid("[(")); // false
console.log(isValid("[")); // false
console.log(isValid("[]")); // true
console.log(isValid("([{}])")); // true
console.log(isValid("[(])")); // false
