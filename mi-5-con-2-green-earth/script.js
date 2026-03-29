 // fetch("https://openapi.programming-hero.com/api/categories")
// .then( res => res.json())
// .then(data =>console.log(data))
// .catch( (e) => console.log(e));


const categoriesContainer = document.getElementById('categoriesContainer')
const treeContainer = document.getElementById('treeContainer')
const loadingspinner = document.getElementById('loading-spinner')
const allTrees = document.getElementById('allTrees')
const treeDetailsModal = document.getElementById('tree-details-modal')
const modalImage = document.getElementById('modalImage')
const modalCategory = document.getElementById('modalCategory')
const modalDescription = document.getElementById('modalDescription')
const modalTitle = document.getElementById('modalTitle')
const modalPrice = document.getElementById('modalPrice')
const cartContainer = document.getElementById('cartContainer')
let card = []
let totalprice = document.getElementById('totalprice')
const emptyCartMessage = document.getElementById('emptyCartMessage')

async function loadCatogories() {
    const res = await fetch("https://openapi.programming-hero.com/api/categories")
    const data = await res.json();
    data.categories.forEach(catogory => {
        // console.log(catogory);
        const btn = document.createElement('button');
        btn.className = "btn btn-outline w-[90%] text-black my-3 "
        btn.innerText = catogory["category_name"]
        btn.onclick = () => selectCategory(catogory.id, btn)
        categoriesContainer.appendChild(btn)

    });
    // console.log(data);
}
async function selectCategory(id, btn) {

    const allbtns = document.querySelectorAll('#categoriesContainer button, #allTrees')

    allbtns.forEach(btnss => {
        btnss.classList.remove('bg-accent')
        btnss.classList.remove('btn-success')
        btnss.classList.add('btn-outline')
    })

    btn.classList.add('bg-accent')
    btn.classList.remove('btn-outline')
    showLoading()

    const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    const data = await res.json();

    loadingspi()
    displayTrees(data.plants)
}
loadCatogories()

allTrees.addEventListener('click', () => {
    const allbtns = document.querySelectorAll('#categoriesContainer button, #allTrees')

    allbtns.forEach(btnss => {
        btnss.classList.remove('bg-accent')
        btnss.classList.remove('btn-success')
        btnss.classList.add('btn-outline')
    })

    allTrees.classList.add('bg-accent')
    allTrees.classList.remove('btn-outline')
    loadTrees()
})

function showLoading() {
    loadingspinner.classList.remove('hidden')
    loadingspinner.classList.add('flex')
}
function loadingspi() {
    loadingspinner.classList.add('hidden')
}
async function loadTrees() {
    showLoading()
    const res = await fetch("https://openapi.programming-hero.com/api/plants")
    const data = await res.json();
    // console.log(data.plants);
    loadingspi()
    displayTrees(data.plants)
}
loadTrees()


function displayTrees(tress) {
    // console.log(tress);
    treeContainer.innerHTML = "";
    tress.forEach(tree => {
        // console.log(tree);
        const card = document.createElement('div');
        card.className = "card bg-white shadow-sm";
        card.innerHTML = `
            <figure>
                <img class="h-[250px] w-full object-cover cursor-pointer" onclick="OpenDetailsModal(${tree.id})" src=${tree.image}
                    alt="Shoes" />
            </figure>
            <div class="card-body">
                <h2 class="card-title" >${tree.name}</h2>
                <p class="line-clamp-2">${tree.description}</p>
                <div class="badge badge-success badge-outline">${tree.category}</div>
                <div class="flex justify-between items-center">
                    <h2 id="price" class="font-bold text-xl text-success">$${tree.price}</h2>
                    <button class="btn btn-success" onclick="addTocart(${tree.id},'${tree.name}',${tree.price})">Buy Now</button>
                </div>
            </div>
        `
        treeContainer.appendChild(card)
    })
}

async function OpenDetailsModal(treeId) {
    const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`)
    const data = await res.json();
    const plantDetails = data.plants;
    modalTitle.textContent = plantDetails.name
    modalPrice.textContent = plantDetails.price
    modalDescription.textContent = plantDetails.description
    modalCategory.textContent = plantDetails.category
    modalImage.src = plantDetails.image
    treeDetailsModal.showModal()

}

function addTocart(id, name, price) {
    // console.log(id, name, price, "add to cart");
    const existing = card.find(item => item.id === id)
    if(existing){
        existing.quantity +=1;
    }
    else{
    card.push({
        id,
        name,
        price,
        quantity: 1
    })
    }
    updateCart()
}

function updateCart() {
    cartContainer.innerHTML = ""
    if(card.length === 0){
        emptyCartMessage.classList.remove('hidden')
        totalprice.innerText = `$${0}`
        return
    }
        emptyCartMessage.classList.add('hidden')
    let total = 0;
    card.forEach(item => {
        total +=item.price * item.quantity
        const cartItem = document.createElement('div')
        cartItem.className = "card card-body bg-blue-50"
        cartItem.innerHTML = `
        <div class="flex justify-between items-center">
            <div class="">
                <h2>${item.name}</h2>
                <p>${item.price} x ${item.quantity}</p>
            </div>
            <button class="btn btn-ghost" onclick="removeFromCard(${item.id})">x</button>
        </div>
        <p class="text-right font-semibold text-xl">${item.price * item.quantity}</p>
        `
        cartContainer.appendChild(cartItem)
           
   })
   totalprice.innerText = `$${total}`
}

function removeFromCard(treeId){
    const updatedCart = card.filter(item => item.id !=treeId)
    card = updatedCart
    updateCart()
}


document.getElementById('btn-search').addEventListener('click', () => {

    showLoading()

    const input = document.getElementById('inpur-search')
    const searchValue = input.value.trim().toLowerCase()

    fetch('https://openapi.programming-hero.com/api/plants')
        .then(res => res.json())
        .then(data => {

            const trees = data.plants

            const filteredTrees = trees.filter(tree =>
                tree.name.toLowerCase().includes(searchValue)
            )

            loadingspi()
            displayTrees(filteredTrees)

        })
})