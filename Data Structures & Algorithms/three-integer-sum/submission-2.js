class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const result = [];
        const uniqueTriplets = new Set();

        for (let i = 0; i < nums.length; i++) {
            const seen = new Set();

            for (let j = i + 1; j < nums.length; j++) {
                const target = -(nums[i] + nums[j]);

                if (seen.has(target)) {
                    const triplet = [nums[i], nums[j], target].sort((a, b) => a - b);

                    const key = triplet.join("#");

                    if (!uniqueTriplets.has(key)) {
                        uniqueTriplets.add(key);
                        result.push(triplet);
                    }
                }

                seen.add(nums[j]);
            }
        }

        return result;
    }
}
