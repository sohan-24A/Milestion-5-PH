// option changing 
const employee ={
    name : 'sohan',
    positin: 'software Engineer'
};


const data = { users: [{ name: "Sadia" }] };

console.log(data.users?.[0]?.name); // "Sadia"
console.log(data.users?.[1]?.name); // undefined