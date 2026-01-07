// Priority queue implementation
class Queue {
  constructor() {
    this.items = [];
  }

  // Add item to queue
  enqueue(item, priority = 0) {
    this.items.push({ item, priority });
    this.items.sort((a, b) => b.priority - a.priority);
  }

  // Remove item from queue
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift().item;
  }

  // View next item
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0].item;
  }

  // Check if empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Get queue size
  size() {
    return this.items.length;
  }

  // Clear queue
  clear() {
    this.items = [];
  }
}

module.exports = Queue;