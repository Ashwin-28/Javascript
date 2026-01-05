//Objects creaction

let obj = {
  name: "Ashwin",
  initial: "S",
  rollno: 195,
  "phone no": 9840595599,
  address: {
    street: "Visaga garden",
    area: "saidapet",
    pincode: 600015,
  },
  hi() {
    console.log("Hello");
  },
};

console.log(obj);
console.log(obj.address);
console.log(obj["name"]);

Object.seal(obj); // can update but not add new key
console.log(Object.isSealed(obj));

console.log(obj.hi());

Object.freeze(obj); // cannot update and add new element
