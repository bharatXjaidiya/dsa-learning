let arr = [5, 21, 47, 2, 51, 0, 5, 24, 5, 2, 5, 3, 0, 5, 31, 5, 5, 2, 156, 21, 52, 1, 520];
let n = arr.length;

for(let i=1; i<n; i++){
    let key = arr[i];
    let j = i-1;

    while(j>=0 && arr[j] > key){
        arr[j+1] = arr[j];
        j--;
    }

    arr[j+1] = key
}

console.log(arr)