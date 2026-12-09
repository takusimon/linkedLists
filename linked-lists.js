class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  #length = 0;

  append(value) {
    const node = new Node(value);

    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.#length++;
  }

  prepend(value) {
    let node = new Node(value);
    node.next = this.head;
    this.head = node;
    this.#length++;
  }

  size() {
    return this.#length;
  }

  headVal() {
    return !this.head ? undefined : this.head;
  }

  tailVal() {
    return !this.tail ? undefined : this.tail;
  }

  at(index) {
    let nextobj;
    if (this.head === null) {
      return;
    } else if (index > this.#length -1) {
      return;
    } else {
      nextobj = this.head;
    }
    for (let i = 0; i < index; i++) {
      nextobj = nextobj.next;
    }
    return nextobj;
  }

  pop () {
    if(this.head){
      const currentHead = this.head;
      this.head = this.head.next;
      currentHead.next = null;
      this.#length --;
      return currentHead;
    }
  }

  contains(value){
    let nextObj;

    if(this.head === null){
      return false;
    } else {
      nextObj = this.head;
    }

    for(let i = 0;i < this.#length; i++){
      if(nextObj.value === value){
        return true;
      } else {
        nextObj = nextObj.next;
      }
    }
    return false;
  }

  findIndex (value) {
     let nextObj;

    if(this.head === null){
      return -1;
    } else {
      nextObj = this.head;
    }

    for(let i = 0;i < this.#length; i++){
      if(nextObj.value === value){
        return i;
      } else {
        nextObj = nextObj.next;
      }
    }
    return -1;
  }

  toString () {
    let nextObj;
    let returnString = ""
    if (this.head === null){
      return returnString;
    } else {
      nextObj = this.head;
    }
    for(let i = 0;i < this.#length;i++){
      if (nextObj.next === null){
        returnString += `(${nextObj.value}) -> `;
        returnString += "null";
      } else {
        returnString += `(${nextObj.value}) -> `;
        nextObj = nextObj.next;
      }
    }
    return returnString;
  }
}

export {LinkedList}

