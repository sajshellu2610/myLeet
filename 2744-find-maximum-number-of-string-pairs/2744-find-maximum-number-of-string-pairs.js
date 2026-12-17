/**
 * @param {string[]} words
 * @return {number}
 */
var maximumNumberOfStringPairs = function(words) {
    let wordDict = {};
    let pairs = 0;
    for (let word of words) {
        let reversedWord = word.split('').reverse().join('');
        if (wordDict[reversedWord]) {
            wordDict[reversedWord]--;
            pairs++;
        } else {
            wordDict[word] = (wordDict[word] || 0) + 1;
        }
    }

    return pairs;
};