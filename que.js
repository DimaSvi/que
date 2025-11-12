class Queue {
  constructor(size) {
    this.queue = new Array(size);
    this.head = 0;
    this.tail = 0;
    this.size = size;
  }

  enqueue(element) {
    if (this.tail === this.size) {
      console.log("full");
      return;
    }
    this.queue[this.tail] = element;
    this.tail++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("none");
      return null;
    }
    const item = this.queue[this.head];
    this.queue[this.head] = undefined;
    this.head++;
    return item;
  }

  isEmpty() {
    return this.head === this.tail;
  }

  isFull() {
    return this.tail === this.size;
  }

  printQueue() {
    console.log("queue", this.queue.slice(this.head, this.tail));
  }
}

const myQueue = new Queue(5);

myQueue.enqueue("14");
myQueue.enqueue("88");
myQueue.enqueue("42");
myQueue.printQueue();

console.log("removed", myQueue.dequeue());
myQueue.printQueue();
