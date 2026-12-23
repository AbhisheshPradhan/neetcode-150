function copyRandomList(head) {
  if (!head) return null;

  let curr = head;
  while (curr) {
    let newNode = new Node(curr.val);
    let temp = curr.random;
    curr.random = newNode;
    newNode.random = temp;
    curr = curr.next;
  }

  curr = head;
  while (curr) {
    let newNode = curr.random;
    newNode.random = newNode.random ? newNode.random.random : null;
    curr = curr.next;
  }

  curr = head;
  while (curr) {
    let newNode = curr.random;
    newNode.next = curr.next ? curr.next.random : null;
    curr = curr.next;
  }

  return head.random;
}
