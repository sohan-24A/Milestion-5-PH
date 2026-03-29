const handleAddProduct = () =>{
    const product = document.getElementById('product')
    const quuantity = document.getElementById('quantity')
    const product1 = product.value;
    const quantity1 = parseInt(quuantity.value);
    // console.log("Product add :", product1,quantity1);
    displayProduct(product1,quantity1)
    addedProductToCart(product1,quantity1)
    product.value = ''
    quuantity.value = ''
}

const displayProduct = (product,quantity) =>{
    const li = document.createElement('li')
    li.innerText = `${product} : ${quantity}`
    const add = document.getElementById('addedProduct')
    add.appendChild(li)
}

const getCart = () =>{
    let cart = {}
    const getCart = localStorage.getItem('cart')
    // console.log(getCart);
    if(getCart){
        cart = JSON.parse(getCart)
    }

    return cart
}

const addedProductToCart = (product,quantity) => {
    const cart = getCart()
    if(cart[product]){
        cart[product]=cart[product] + quantity
    }
    else{
        cart[product] = quantity;
    }
    console.log(cart);
    // console.log('cart', cart);
    const cartJson = JSON.stringify(cart)
    localStorage.setItem('cart',cartJson)
}

const display = () =>{
    const get = getCart()
    for(const product in get){
        const quantity = get[product]
        console.log(product,quantity);
        displayProduct(product,quantity)
    }
}
display()