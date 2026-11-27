let arr = [1,2,3,7,5];

let sum = 0;
count = 0;
let target = 12;

for(let i=0; i<arr.length;i++){
    for(let j=i; j<arr.length;j++){
        sum = sum +  arr[j]
        if(sum == target) count++;
    }
    sum = 0;
}


console.log(count)