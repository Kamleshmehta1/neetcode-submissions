class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const ans = Array.from({ length: nums.length }, () => 1);

        let curr = 1;

        for (let i = 0; i < nums.length; i++) {
            ans[i] *= curr;
            curr *= nums[i];
        }

        curr = 1;

        for (let i = nums.length - 1; i >= 0; i--) {
            ans[i] *= curr;
            curr *= nums[i];
        }

        return ans;
    };
}
