let prompt = require("prompt-sync")();

let str = prompt("Enter the Sting : ");
let result = "";

for(let i=0; i<str.length;i++){
    if(str.charCodeAt(i) >= 65 && str.charCodeAt(i) <=90){
        //upper case letters
        result = result + str[i].toLowerCase();
    }
    else if(str.charCodeAt(i) >= 61 && str.charCodeAt(i) <=122){
        //lower case letters
        result = result + str[i].toUpperCase();
    }
    else{
        //not a character
        result = result + str[i]
    }
}

console.log(result)