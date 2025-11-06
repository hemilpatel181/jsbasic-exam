let palindrome = "madam";

let reversed = palindrome.split("").reverse().join("");

if(reversed === palindrome){
    console.log("it is a palindrome ...");
}else{
    console.log("it is not a palindrome ...")
}