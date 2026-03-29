// function declaration 
console.log(add(23,40));
function add(num1, num2){
    return num1 + num2
}

// console.log(add2(20,30));
// function expression 
const add2 = function(num1, num2){
    return num1  + num2
}
console.log(add2(20,30));

// arrow function 
const add3 = (num1, num2) =>  num1 + num2
console.log(add3(20, 50));


const add4 = x => 10 * x
console.log(add4(20));

const add5 = (x,y) =>x - y
console.log(add5(9,6));