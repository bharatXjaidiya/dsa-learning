let Sentence = "bharat is a good coder";
let ans = "";
let arr = Sentence.split(" ");

for (let i = 0; i < arr.length; i++) {
    let word = arr[i];

    if (word.length === 1) {
        ans = ans + word.toUpperCase() + " ";
        continue;
    }

    let first = word[0].toUpperCase();
    let mid = word.substring(1, word.length - 1);
    let last = word[word.length - 1].toUpperCase();

    ans = ans + (first + mid + last) + " ";
}

console.log(ans.trim());   // "BharaT IS A GooD CodeR"