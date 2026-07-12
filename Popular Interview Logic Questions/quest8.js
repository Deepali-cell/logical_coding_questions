class ListNode {
  constructor(val) {
    this.data = val;
    this.next = null;
  }
}


let head = null;
let head2 = null;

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
