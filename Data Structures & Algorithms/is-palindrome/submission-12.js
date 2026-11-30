class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0
        let r = s.length - 1
        const isAlnum = (char) => /[a-zA-Z0-9]/.test(char)

        while (l < r) {
            while (l < r && !isAlnum(s[l])) l++;
            while (l < r && !isAlnum(s[r])) r--;

            if (s[l].toLowerCase() !== s[r].toLowerCase()) {
                return false
            }
            l++;
            r--;
        }

        return true
    }
}
