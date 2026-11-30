let arr = [5, 21, 47, 2, 51, 0, 5, 24, 5, 2, 5, 3, 0, 5, 31, 5, 5, 2, 156, 21, 52, 1, 520];
let n = arr.length;

for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[min]) {
            min = j;
        }
    }
    if (i != min) {
        let temp = arr[i];
        arr[i] = arr[min];
        arr[min] = temp;
    }
}

console.log(arr)