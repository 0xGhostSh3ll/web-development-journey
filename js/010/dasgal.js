const arr =[5, 12, 8, 20, 3];
const ar = arr.filter((number)=>number >10);
console.log(ar);


const words = ["alim", "banana", "kiwi", "orange"] ;
const word = words.filter((n)=> n.length>4);
console.log(word); 




const numbers = [1, 2, 3, 4, 5, 6];
const even = numbers.filter((n)=>n %2===0);
const kaw = even.map((n)=>n*n);
console.log(kaw);