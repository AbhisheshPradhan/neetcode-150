class ListNode {
  public val: number;
  public next: ListNode | null;

  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head: ListNode | null): ListNode | null {
  let curr = head;
  let prev = null;

  while (curr) {
    let temp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = temp;
  }
  return prev;
}

console.log(reverseList([0, 1, 2, 3])); // [3,2,1,0]
