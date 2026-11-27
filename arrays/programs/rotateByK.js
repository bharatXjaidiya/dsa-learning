let arr = [1,2,3,4,5];
let k = 5;


k = k % arr.length; // edge case agar length ke multiple hai toh rotation krwani hi kyo hai array same hi hoga
// length = 5;
// k = 6;
// k%length = 1;
//matlab ek baar hi rotaion krwao 
//kha 6 bar kha ek bar toh cost bachegi

for(let j=1; j<=k; j++){
    for(let i=1; i<arr.length;i++){
        let temp = arr[i];
        arr[i] = arr[i-1];
        arr[i-1] = temp;
    }
}

console.log(arr)