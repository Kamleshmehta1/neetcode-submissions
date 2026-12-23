class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set();

        let max = 0;

        if (!nums.length) return 0;

        for (let i = 0; i < nums.length; i++) {
            set.add(nums[i]);
        }

        for (let i = 0; i < nums.length; i++) {
            let longestConsecutiveCount = 0;

            if (!set.has(nums[i] - 1)) {
                let j = nums[i];

                while (set.has(j)) {
                    longestConsecutiveCount++;
                    j++;
                }
            }

            max = Math.max(max, longestConsecutiveCount);
        }

        return max;
    }
}
