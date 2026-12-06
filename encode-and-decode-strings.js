/**
 * @param {string[]} strs
 * @returns {string}
 */
function encode(strs) {
  let res = "";

  strs.forEach((s) => {
    res += s.length + "|" + s;
  });

  return res;
}

/**
 * @param {string} str
 * @returns {string[]}
 */

function decode(str) {
  let i = 0;
  let strs = [];
  while (i < str.length) {
    let lengthS = "";

    while (str[i] != "|") {
      lengthS += str[i];
      i++;
    }

    strs.push(str.substring(i + 1, i + 1 + parseInt(lengthS)));

    i = i + 1 + parseInt(lengthS);
  }
  return strs;
}

// console.log(encode(["we", "say", ":", "yes", "!@#$%^&*()"]));
console.log(decode("2|we3|say1|:3|yes10|!@#$%^&*()"));
// 2|we3|say1|:3|yes10|!@#$%^&*()
