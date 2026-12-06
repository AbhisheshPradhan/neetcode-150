const assert = require("assert");

/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
// n^2
// function dailyTemperatures(temperatures) {
//   if (temperatures.length <= 1) return [0];

//   let res = [];
//   let right = 1;

//   for (let left = 0; left < temperatures.length; left++) {
//     while (right < temperatures.length) {
//       if (temperatures[left] < temperatures[right]) {
//         res.push(right - left);
//         break;
//       }
//       right++;
//       if (right == temperatures.length) {
//         res.push(0);
//         break;
//       }
//     }

//     right = left + 1;
//   }

//   return res;
// }

function dailyTemperatures(temperatures) {
  if (temperatures.length < 2) return [0];

  let res = [0];
  let stack = [temperatures.length - 1];

  for (let curr = temperatures.length - 2; curr >= 0; curr--) {
    if (temperatures[curr] < temperatures[curr + 1]) {
      res.push(1);
      stack.push(curr);
    } else {
      let found = false;
      while (!found && stack.length > 0) {
        let top = stack[stack.length - 1];
        if (temperatures[curr] >= temperatures[top]) {
          stack.pop();
        } else {
          res.push(top - curr);
          found = true;
        }
      }
      if (!found) {
        res.push(0);
      }
      stack.push(curr);
    }
  }

  return res.reverse();
}

console.log(dailyTemperatures([89, 62, 70, 58, 47, 47, 46, 76, 100, 70]));

// console.log(dailyTemperatures([30, 38, 30, 36, 35, 40, 28]));

// console.log(dailyTemperatures([30, 38, 30, 36, 35, 40, 28, 42]));

// console.log(dailyTemperatures([22, 21, 20]));

// assert.deepStrictEqual(
//   dailyTemperatures([30, 38, 30, 36, 35, 40, 28]),
//   [1, 4, 1, 2, 1, 0, 0],
// );

// assert.deepStrictEqual(dailyTemperatures([22, 21, 20]), [0, 0, 0]);

// find temperatur higher than the current temperature to the right
// distance = add to res[]
