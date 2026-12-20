// Linked List class implementation
class ListNode {
  public val: number;
  public next: ListNode | null;

  constructor(data: number) {
    this.val = data;
    this.next = null;
  }
}

class LinkedList {
  public head: ListNode | null;

  constructor(arr: number[] = []) {
    this.head = null;
    for (const data of arr) {
      this.append(data);
    }
  }

  private append(data: number) {
    const node = new ListNode(data);
    if (this.head === null) {
      this.head = node;
      return;
    }
    let curr = this.head;
    while (curr.next) {
      curr = curr.next;
    }
    curr.next = node;
  }

  public reverse(): ListNode | null {
    let prev = null;
    let curr = this.head;

    if (curr) {
      let temp = curr.next;
      curr.next = prev;
      prev = curr;
      curr = temp;
    }
    return prev;
  }

  public deleteNode(node: ListNode): ListNode | null {
    let prev = null;
    let curr = this.head;
    while (curr && curr.val != node.val) {
      prev = curr;
      curr = curr.next;
    }

    if (!prev && curr) {
      return curr.next;
    } else if (prev && curr) {
      prev.next = curr.next;
    }

    return this.head;
  }
}
