const colors = ["tsagaan" , "har" , "tsenher", "ulaan"];
console.log(colors[0]);
console.log(colors[colors.length -1]);



for(let i =0 ; i<colors.length;i++){
    console.log(colors[i]);
}



function average (arr) {
    let sum = 0;
    for(let i =0; i<arr.length; i++ ){
        sum += arr[i]
    }
    return sum / arr.length
}
console.log(average([10, 20 ,30]));


function countEven(arr){
    let count =0 ;
    for(let i = 0; i<arr.length; i++){
        if(arr[i]%2===0){
            count ++
        }
    }
    return count;
}
console.log(countEven([1, 2, 3, 4, 6])); 