class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        const frequency = new Array(26).fill(0);

        for (let i = 0; i < s.length; i++) {
            const sCharCode = s[i].charCodeAt(0) - 97;
            const tCharCode = t[i].charCodeAt(0) - 97;

            frequency[sCharCode]++;
            frequency[tCharCode]--;
        }

        return frequency.every((ele) => ele === 0);
    }
}
