let arr = [1,2,3,4,5]


if(arr.length === 0 || arr.length === 1) return arr

for(let i=1; i<arr.length; i++){
    let temp = arr[i];
    arr[i] = arr[i-1];
    arr[i-1] = temp
}

console.log(arr)