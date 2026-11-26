let arr = [1,2,0,-5,3,7,-10,-11,8,-4]

let i=0;
let j=arr.length-1;

while(i<j){
    if(arr[i] >= 0 && arr[j] < 0){
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }

    if(arr[i] < 0) i++;
    if(arr[j] >= 0) j--;
}

console.log(arr)