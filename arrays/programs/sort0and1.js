let arr = [1, 1, 0, 1, 0, 1, 1, 0]


//brute force

// for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] === 1) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (arr[j] === 0) {
//                 let temp = arr[i];
//                 arr[i] = arr[j];
//                 arr[j] = temp
//             }
//         }
//     }
// }

//optimal approach -> two pointer approach

for (let i = 0, j = arr.length - 1; i < j;) {
    if (arr[i] == 1 && arr[j] == 0) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }

    if (arr[i] == 0) i++
    if (arr[j] == 1) j--
}
console.log(arr)