class LinkedList {
  constructor(node = null) {
    this.node = node;
  }
  append(data) {
    const newNode = new Node(data);
    if (this.node === null) {
      this.node = newNode;
      return;
    }
    let current = this.node;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
    return;
  }
  prepend(data) {
    const newNode = new Node(data);
    if (this.node === null) {
      this.node = newNode;
      return;
    }
    newNode.next = this.node;
    this.node = newNode;
  }
  size() {
    if (this.node === null) {
      return 0;
    }
    let total = 1;
    let current = this.node;
    while (current.next !== null) {
      current = current.next;
      total += 1;
    }
    return total;
  }
  head() {
    if (this.node === null) {
      return;
    }
    return this.node.data;
  }
  tail() {
    if (this.node === null) {
      return;
    }
    let current = this.node;
    while (current.next !== null) {
      current = current.next;
    }
    return current.data;
  }
  at(index) {
    let i = 0;
    let current = this.node;
    while (i < index) {
      if (current.next === null) {
        return;
      }
      current = current.next;
      i++;
    }
    return current.data;
  }
  pop() {
    if (this.node === null) {
      return;
    }
    let current = this.node;
    this.node = this.node.next;
    return current.data;
  }
  contains(data) {
    if (this.node === null) {
      return false;
    }
    let current = this.node;
    while (current.data !== data) {
      if (current.next === null) {
        return false;
      }
      current = current.next;
    }
    return true;
  }
  findIndex(data) {
    if (this.node === null) {
      return -1;
    }
    let i = 0;
    let current = this.node;
    while (current.data !== data) {
      if (current.next === null) {
        return -1;
      }
      current = current.next;
      i++;
    }
    return i;
  }
  toString() {
    if (this.node === null) {
      return "";
    }
    let string = "";
    let current = this.node;
    while (current.next !== null) {
      string += `(${current.data}) -> `;
      current = current.next;
    }
    string += `(${current.data}) -> null`;
    return string;
  }
  insertAt(index, ...args) {
    let list = [];
    for (let arg of args) {
      const node = new Node(arg);
      list.push(node);
    }
    if (this.node === null) {
      this.node = list[0];
      let current = this.node;
      for (let i = 1; i < list.length; i++) {
        current.next = list[i];
        current = current.next;
      }
      return;
    }
    if (index === 0) {
      let currentTail = this.node;
      this.node = list[0];
      let current = this.node;
      for (let i = 1; i < list.length; i++) {
        current.next = list[i];
        current = current.next;
      }
      current.next = currentTail;
    }
    let current = this.node;
    let j = 0;
    while (j < index - 1) {
      if (current.next === null) {
        return;
      }
      current = current.next;
      j++;
    }
    let tailCurrent = current.next;
    for (let k = 0; k < list.length; k++) {
      current.next = list[k];
      current = current.next;
    }
    current.next = tailCurrent;
    return;
  }
  removeAt(index) {
    let current = this.node;
    if (current === null) {
      return;
    }
    if (index === 0) {
      this.node = this.node.next;
      return;
    }
    let i = 0;
    while (i < index - 1) {
      if (current.next === null) {
        return;
      }
      current = current.next;
      i++;
    }
    current.next = current.next.next;
    return;
  }
}

class Node {
  constructor(data = null, next = null) {
    this.data = data;
    this.next = next;
  }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
