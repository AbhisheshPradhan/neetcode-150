function evalRPN(tokens: string[]): number {
  let stack: number[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] == "+") {
      stack.push(stack.pop()! + stack.pop()!);
    } else if (tokens[i] == "-") {
      stack.push(-stack.pop()! + stack.pop()!);
    } else if (tokens[i] == "/") {
      let lastItem = stack.pop();
      let secondLastItem = stack.pop();
      stack.push(Math.trunc(secondLastItem! / lastItem!));
    } else if (tokens[i] == "*") {
      stack.push(stack.pop()! * stack.pop()!);
    } else {
      stack.push(parseInt(tokens[i]));
      // console.log(stack);
    }
  }
  return stack[0];
}
// console.log(evalRPN(["1", "2", "+", "6", "-", "3", "/", "10", "*", "3", "/"])); // 3
// console.log(evalRPN(["1", "2", "+", "3", "*", "4", "-"])); // ((1 + 2) * 3) - 4 = 5
//
console.log(evalRPN(["4", "13", "5", "/", "+"])); // 6
