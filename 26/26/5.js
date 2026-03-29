
// Spread operator (...) is used to expand an array or object into individual elements.
const max = Math.max(3,5,2,6,6,8)
console.log(max);

const num = [3,5,6,7,8]
console.log(Math.max(...num));

const num1 = [3,5,6]
function sum(x,y,z){
    console.log(x,y,z);
}
sum(...num1)