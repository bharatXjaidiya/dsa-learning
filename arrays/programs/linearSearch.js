let prompt = require("prompt-sync")()
const arr  = [1,2,3,4,5,7,9,178,2,4,2,52,1,2,0];

const target = Number(prompt("Enter the target value : "));
let index = -1;

for(let i=0; i<arr.length; i++){
    if(arr[i] === target){
        index = i;
        break;
    }
}
console.log(`The target is found on the index ${index}`);