let str = "Ashwin";
let str2 = "Benny Joseph";

let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
//to print a array
console.log(arr1.forEach((a) => console.log(a)));
//addes at the last
console.log(arr1.push("hello", "hi", "benny"));
console.log(arr1);

console.log(arr1.pop()); // remove the last one
console.log(arr1);
console.log(arr1.length); // gives the arr length

console.log(arr1.shift());// removes the first one
console.log(arr1);

console.log(arr1.unshift("1234"));// addes to the first
console.log(arr1);