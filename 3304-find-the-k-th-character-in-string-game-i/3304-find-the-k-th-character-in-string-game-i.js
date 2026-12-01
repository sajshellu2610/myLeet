/**
 * @param {number} k
 * @return {character}
 */
var kthCharacter = function(k) {
    let asc = [0];
    while (asc.length < k) {
        const len = asc.length;
        for (let i = 0; i < len; i++) {
            asc.push((asc[i] + 1) % 26);
        }
    }
    return String.fromCharCode(asc[k - 1] + 'a'.charCodeAt(0));
};