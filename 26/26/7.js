const king = {
    name:'sohan',
    age:66,
    kingdom:'Dhaka'
}

const keys = Object.keys(king)
const value = Object.values(king)
const entries = Object.entries(king)

// console.log(keys);
// console.log(value);
// console.log(entries);

// Object.freeze(king)
Object.seal(king)
delete king.age
king.queen = 'sdfjsf'
console.log(king);