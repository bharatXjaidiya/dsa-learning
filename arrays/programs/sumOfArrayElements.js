let prompt = require("prompt-sync")();

let n = Number(prompt("Enter the size of the array : "));

let arr = new Array(n);

for(let i=0; i<arr.length; i++){
    arr[i] = Number(prompt("Enter the " + (i+1) + " elemets of the array : "))
}

console.log("Array is : " + arr)

let sum = 0;

for(let i=0; i<arr.length; i++){
    sum = arr[i] + sum;
}

console.log("Sum of the elements of the array elements is : " + sum)