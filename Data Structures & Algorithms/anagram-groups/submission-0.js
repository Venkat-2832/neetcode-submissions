class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    
    groupAnagrams(strs) {
        const group = new Map ();

        for(const word of strs){

            const  key = word.split('').sort().join('')

            if(!group.has(key)){

                group.set(key,[]);

            }
            group.get(key).push(word)
        }
        return Array.from(group.values());
    }
}
