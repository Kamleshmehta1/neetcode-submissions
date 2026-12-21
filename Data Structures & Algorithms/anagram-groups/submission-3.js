class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (let i = 0; i < strs.length; i++) {
            const frequency = new Array(26).fill(0);

            for (let x of strs[i]) {
                const charCode = x.charCodeAt(0) - 97;
                frequency[charCode]++;
            }

            const freqHash = frequency.join("#");

            if (map.has(freqHash)) {
                const existingArr = map.get(freqHash);
                map.set(freqHash, [...existingArr, strs[i]]);
            } else {
                map.set(freqHash, [strs[i]]);
            }
        }

        const output = [];

        for (let [, value] of map) {
            output.push(value);
        }

        return output;
    }
}
