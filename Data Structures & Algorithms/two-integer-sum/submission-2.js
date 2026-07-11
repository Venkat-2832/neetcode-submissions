class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const indexed = nums.map((val, idx) => [val, idx]);
        
        // Sort by value
        indexed.sort((a, b) => a[0] - b[0]);
        
        let i = 0, j = indexed.length - 1;
        
        while (i < j) {
            const sum = indexed[i][0] + indexed[j][0];
            
            if (sum === target) {
                return [indexed[i][1], indexed[j][1]].sort((a, b) => a - b);
            }
            
            if (sum < target) {
                i++;
            } else {
                j--;
            }
        }
        
        return [];

    }
}
