/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {

    merge(left, right) {
        let dummyNode = new ListNode(-1);
        let tail = dummyNode;

        while (left !== null && right !== null) {
            if (left.val <= right.val) {
                tail.next = left;
                left = left.next;
            } else {
                tail.next = right;
                right = right.next;
            }

            tail = tail.next;
        }

        tail.next = left !== null ? left : right;

        return dummyNode.next;
    }

    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(list) {
        while (list.length > 1) {
            let mergedLists = [];

            for (let i = 0; i < list.length; i += 2) {
                const left = list[i];
                const right = i + 1 < list.length ? list[i + 1] : null;

                mergedLists.push(this.merge(left, right));
            }

            list = mergedLists;
        }

        return list.length > 0 ? list[0] : null;
    }
}
