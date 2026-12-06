function maxProfit(prices) {
  let max = 0;
  let buy = 0;

  for (let sell = 0; sell < prices.length; sell++) {
    if (prices[buy] >= prices[sell]) {
      buy = sell;
    }
    max = Math.max(max, prices[sell] - prices[buy]);
  }

  return max;
}
// Output: 6
console.log(maxProfit([10, 1, 5, 6, 7, 0]));

// Output: 0
console.log(maxProfit([10, 8, 7, 5, 2]));

// Output: 1
console.log(maxProfit([3, 4, 1]));

// Output: 2
console.log(maxProfit([2, 1, 2, 1, 0, 1, 2]));
