let str = "RamRamSirJik";

//method1 -> take more time complexity
// let done = "";

// for(let i=0; i<str.length;i++){
//     if(done.includes(str[i])) continue; //already done 
//     done = done + str[i]
//     let count = 1;

//     for(let j=i+1;j<str.length;j++){
//         if(str[j] === str[i]) count++;
//     }

//     console.log(str[i],count)

// }



//method 2 -> which take less time and constant space
let arr = new Array(128).fill(0); //array of count of all aphanumerics

for(let i=0; i<str.length;i++){
    let index = str.charCodeAt(i);
    arr[index]++;
}

for(let i=0; i<arr.length;i++){
    if(arr[i]){
        console.log(String.fromCharCode(i),arr[i])
    }
}

//for only lower case minus with 97 for upper case minus with 65 and then maintain the array of only 26 length