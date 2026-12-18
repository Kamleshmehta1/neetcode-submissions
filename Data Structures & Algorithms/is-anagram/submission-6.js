class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        const frequency = new Array(52).fill(0);

        for (let i = 0; i < s.length; i++) {
            let sCharCode = s[i].charCodeAt(0);
            let tCharCode = t[i].charCodeAt(0);

            sCharCode = sCharCode >= 97 ? sCharCode - 97 + 26 : sCharCode - 65;
            tCharCode = tCharCode >= 97 ? tCharCode - 97 + 26 : tCharCode - 65;

            frequency[sCharCode]++;
            frequency[tCharCode]--;
        }

        return frequency.every((ele) => ele === 0);
    }
}
