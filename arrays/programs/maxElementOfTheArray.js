let arr = [1 , 5 , 8 , 100 , 7 , 10 ];

let max = arr[0]


for(let i=1; i<arr.length; i++){
    if(arr[i] > max){
        max = arr[i]
    }
}

console.log("Maximum element is  : " + max)