const addnumbertols = () => {
    const number = Math.ceil(Math.random()*100)
    console.log(number);
    localStorage.setItem('number',number)
}

const getNumberFromLs = () =>{
    const number = localStorage.getItem('number')
    console.log("from local stroage :", number);
}

const setObjectsToLs = () =>{
    const customer = {name:'sohan', product:3, price: 50}
    const cus = JSON.stringify(customer)
    localStorage.setItem('customer', cus)
}

const readFrom = () =>{
    const customer = localStorage.getItem('customer')
    const data = JSON.parse(customer)
    console.log("get Item", data.name);
}