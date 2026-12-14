/*
Given an array of strings strs, group the anagrams together.
You can return the answer in any order.
*/

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    const obj = {}

    for (const word of strs) {
        const sortedLetters = word.split("").sort().join("")
        if (Object.hasOwn(obj, sortedLetters)) {
            obj[sortedLetters].push(word)
        } else {
            obj[sortedLetters] = [word]
        }
    }

    return Object.values(obj)
}

const strs1 = ["eat", "tea", "tan", "ate", "nat", "bat"]
const strs2 = [""]
const strs3 = ["a"]

console.log(groupAnagrams(strs1))
console.log(groupAnagrams(strs2))
console.log(groupAnagrams(strs3))