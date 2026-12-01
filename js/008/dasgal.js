const number = [1, 2, 3, 4, 5];
const double = number.map((n) => n * n );
console.log(double);

const filter = [5, 12, 8, 20, 3 ];
const ten = filter.filter((s) => s>10);
console.log(ten);


const name = ["alim", "banana", "kiwi"];
const word = name.map((word) => word.toUpperCase());
console.log(word);


const kaw = [1, 2, 3, 4, 5, 6];
const even = kaw.filter((ss)=> ss%2 ===0);
const n2= even.map((nn)=> nn *nn);
console.log(even);
console.log(n2)