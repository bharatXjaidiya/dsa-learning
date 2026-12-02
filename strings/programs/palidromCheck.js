let str = "BaaB";


//method 1 -> check with the reverse version but take more space bcoz in very iteration there is new space for the rev(new rev string made)

// let rev = "";
// for (let i = str.length - 1; i >= 0; i--) {
//     rev = rev + str[i]
// }
// if (rev === str) console.log("Palidrom.")
// else console.log("Not Palidrom")

//method 2 -> via two pointer

let i=0;
let j=str.length-1;
let isPalidrom = true
while(i<j){
    if(str[i] != str[j]){
        isPalidrom = false
        break
    }
    i++;
    j--;
}
if(isPalidrom) console.log("palidrom")
else console.log("not palidrom")
