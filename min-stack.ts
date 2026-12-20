class MinStack {
  private stack: number[];
  private min: number[];

  constructor() {
    this.stack = [];
    this.min = [];
  }

  /**
   * @param {number} val
   * @return {void}
   */
  push(val: number): void {
    this.stack.push(val);

    if (this.min.length == 0) {
      this.min.push(val);
    } else if (val <= this.min[this.min.length - 1]) {
      this.min.push(val);
    }
  }

  /**
   * @return {void}
   */
  pop(): void {
    if (this.stack.pop() == this.min[this.min.length - 1]) {
      this.min.pop();
    }
  }

  /**
   * @return {number}
   */
  top(): number {
    return this.stack[this.stack.length - 1];
  }

  /**
   * @return {number}
   */
  getMin(): number {
    console.log(this.min);
    return this.min[this.min.length - 1];
  }

  getStack(): number[] {
    return this.stack;
  }

  printAll(): void {
    console.log(s.getStack());
    console.log(s.getMin());
  }
}

let s = new MinStack();
s.push(-2);
s.printAll();
s.push(-2);
s.printAll();
s.push(-3);
s.printAll();
s.push(-3);
s.printAll();
s.pop();
s.printAll();
