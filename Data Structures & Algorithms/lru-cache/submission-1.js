
class ListNode {
  constructor(key, val) {
    this.key = key;
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.map = new Map();
    this.capacity = capacity;

    this.head = null;
    this.tail = null;
  }

  // Remove node from its current position
  removeNode(node) {
    if (node === this.head) {
      this.head = node.next;
    } else {
      node.prev.next = node.next;
    }

    if (node === this.tail) {
      this.tail = node.prev;
    } else {
      node.next.prev = node.prev;
    }

    node.prev = null;
    node.next = null;
  }

  // Add node at tail (MRU)
  addToTail(node) {
    if (this.tail === null) {
      this.head = node;
      this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }
  }

  // Move existing node to MRU position
  moveToTail(node) {
    if (node === this.tail) return;

    this.removeNode(node);
    this.addToTail(node);
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    if (!this.map.has(key)) return -1;

    const existingNode = this.map.get(key);

    this.moveToTail(existingNode);

    return existingNode.val;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    if (this.map.has(key)) {
      const existingNode = this.map.get(key);

      existingNode.val = value;
      this.moveToTail(existingNode);

      return;
    }

    // Evict LRU node if capacity is full
    if (this.map.size >= this.capacity) {
      const oldestNode = this.head;

      this.removeNode(oldestNode);
      this.map.delete(oldestNode.key);
    }

    const newNode = new ListNode(key, value);

    this.addToTail(newNode);
    this.map.set(key, newNode);
  }
}
