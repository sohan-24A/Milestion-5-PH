const product = {
    name: 'iphone',
    price: 779,
    description: 'A smartphone by Apple'

};

const newPrice = product.price + 100;
const phoneName = `This is ${product.name}`;
// console.log(phoneName);


const {name,price:phonePrice ,brand} = {name:'iphone',price:799, brand:'Apple'}
// console.log(phonePrice);

const [first, second] = [20, 10]
// console.log(first,second);

const fruits = ["Apple", "Banana", "Orange"];
const [f] =fruits 
console.log(f);