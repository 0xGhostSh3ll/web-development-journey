function square(n){
    return n * n
}
console.log(square(5));
console.log(square(14));


function isAdult(age){
    return age>=18
}
console.log(isAdult(15));
console.log(isAdult(22));

function max0f3(a,b ,c) {
    if (a>b && a>c){
        return a;
    }else if(b>c){
        return b;
    }else{
        return c;
    }
}
console.log(max0f3(10, 7, 11));
console.log(max0f3(3, 7, 1));
console.log(max0f3(11, 3, 6));


function multiplication(n){
    for(let i = 1 ; i<=10; i++){
        console.log(`${n} x ${i} = ${n*i}`)
    }
}
console.log(multiplication(5));