let str1 = "statertyse";
let str2 = "tastertyse"

if (str1.length != str2.length) {
    console.log("Not anagram");
    return;
}

//use only one array
let arr = new Array(128).fill(0);

for (let i = 0; i < str1.length; i++) {
    let index1 = str1.charCodeAt(i);
    arr[index1]++;

    let index2 = str2.charCodeAt(i);
    arr[index2]--;
}

for (let i = 0; i < arr.length; i++) {
    if (arr[i] != 0) {
        console.log("not anagram")
        return ;
    }
}

console.log("anagram")