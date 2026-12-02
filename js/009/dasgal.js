const word = "programing";
const part = word.slice(3,6);
console.log(part);

const hlo = "hello";
const ello = hlo.slice(1)
console.log(ello);


const arr = [1, 2, 3, 4, 5];
const ar = arr.slice(-2);
console.log(ar);


const names = ["bat", "boLd", "ganAa"];
const nem =names.map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase() );
console.log(nem);