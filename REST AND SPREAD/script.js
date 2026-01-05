let arr = [1, 2, 3, 4, 5, 6, 7, 8];

//SPREAD
console.log(arr);
console.log(...arr);

//REST
function demo(a, ...b) {
  console.log(a, ...b);
}
demo(1, 2, 3, 4, 5, 6, 7, 8);
