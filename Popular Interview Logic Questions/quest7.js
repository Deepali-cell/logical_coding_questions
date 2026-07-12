class ListNode {
  constructor(val) {
    this.data = val;
    this.next = null;
  }
}

let head = null;

function insertNode(val) {
  let newNode = new ListNode(val);
  if (!head) {
    head = newNode;
    return;
  }
  let temp = head;

  while (temp.next !== null) {
    temp = temp.next;
  }

  temp.next = newNode;
}

function showList() {
  if (!head) {
    console.log("no list");
    return;
  }
  let temp = head;
  while (temp) {
    console.log(temp.data);
    temp = temp.next;
  }
}

insertNode(4);
insertNode(6);
insertNode(9);

console.log("before reversing :");
showList();

function reverseList() {
  if (!head) {
    console.log("no list");
    return;
  }

  let prev = null;
  let current = head;
  while (current) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  head = prev;
}
reverseList();
console.log("after reversing :");
showList();
