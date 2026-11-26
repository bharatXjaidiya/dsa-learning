const arr = [1,100,4,100,100,5,14];

let max = arr[0]
let secondMax = null;

for(let i=1; i<arr.length;i++){
    if(arr[i] > max){
        secondMax = max
        max = arr[i]
    }
    else if(arr[i] > secondMax && arr[i] != max){
        secondMax = arr[i]
    }
}

console.log("The second max elemt is  : " + secondMax)