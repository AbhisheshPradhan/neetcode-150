class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs) {
    let map = new Map();

    for (let s of strs) {
      let sortedStr = s.split("").sort().join("");
      if (map.has(sortedStr)) {
        map.set(sortedStr, [...map.get(sortedStr), s]);
      } else {
        map.set(sortedStr, [s]);
      }
    }

    return [...map.values()];
  }
}
