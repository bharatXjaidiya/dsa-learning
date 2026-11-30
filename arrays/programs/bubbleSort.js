let arr = [5, 21, 47, 2, 51, 0, 5, 24, 5, 2, 5, 3, 0, 5, 31, 5 , 5, 2, 156, 21, 52, 1, 520];
let n = arr.length;

for (let i = 0; i < n; i++) {
    //n-1 phases will be there
    for (let j = 0; j < n - i - 1; j++){
        //in phase the no. of operations will be reduced by 1
        if(arr[j] > arr[j+1]){
            let temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1] = temp
        }
    }
}

console.log(arr)