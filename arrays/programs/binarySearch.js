const prompt = require("prompt-sync")();
const a = [1,4,5,581,4,5,2,45,2,4,5,1,45,2,1,52];
const arr = a.sort(); //the array should be sorted for the binary search
const target = Number(prompt("Enter the target : "));

let index = -1;
let s = 0;
let e = arr.length-1;

while(s<=e){
    let mid = Math.floor((s+e)/2); //fine for the js only 

    if(arr[mid] === target){
        index = mid;
        break;
    }
    else if(arr[mid] < target){
        s = mid + 1;
    }
    else{
        e = mid - 1;
    }
}
console.log(arr)
console.log("The target is found on the index " + index)
