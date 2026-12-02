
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

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    if (!this.map.has(key)) return -1;

    const existingNode = this.map.get(key);

    if (existingNode === this.tail) {
      return existingNode.val;
    }

    if (this.head === existingNode) {
      this.head = existingNode.next;
      this.head.prev = null;
    } else {
      existingNode.next.prev = existingNode.prev;
      existingNode.prev.next = existingNode.next;
    }

    existingNode.prev = this.tail;
    existingNode.next = null;
    this.tail.next = existingNode;
    this.tail = existingNode;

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

      if (existingNode === this.tail) return;

      if (this.head === existingNode) {
        this.head = existingNode.next;
        this.head.prev = null;
      } else {
        existingNode.next.prev = existingNode.prev;
        existingNode.prev.next = existingNode.next;
      }

      existingNode.prev = this.tail;
      existingNode.next = null;
      this.tail.next = existingNode;
      this.tail = existingNode;

    } else {
      if (this.map.size >= this.capacity) {
        const oldestNode = this.head;

        this.head = oldestNode.next;

        if (this.head === null) {
          this.tail = null;
        } else {
          this.head.prev = null;
        }

        this.map.delete(oldestNode.key);
      }

      const newNode = new ListNode(key, value);

      if (this.head === null) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        newNode.prev = this.tail;
        this.tail.next = newNode;
        this.tail = newNode;
      }

      this.map.set(key, newNode);
    }
  }
}
