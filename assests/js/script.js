const categoryContainer = document.getElementById('category-cotainer')
const treeCardContainer = document.getElementById('tree-card-container')
const treeDetailsModal = document.getElementById('tree-details-modal')
const modalContainer = document.getElementById('modalContainer')
const cartContainer = document.getElementById('cart-shopping-container')
const totalPrice = document.getElementById('total-price')
const calculatePrice = document.getElementById('calculate-price')

let carts = []

const manageSpinner = (status) => {
    if(status == true){
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('tree-card-container').classList.add('hidden')
    } else{
        document.getElementById('tree-card-container').classList.remove('hidden')
        document.getElementById('spinner').classList.add('hidden')
    }
}

const loadAllPlants = async() => {
    manageSpinner(true)
    try{
        const res = await fetch('https://openapi.programming-hero.com/api/plants')
        const data = await res.json()
        const plants = data.plants
        treeCardContainer.innerHTML = ''
        showAllPlants(plants)
    } catch(error){
        console.log(error)
    }
}

const showAllPlants = (plants) => {
    plants.forEach((plant) => {
        // console.log(plant.image)
        treeCardContainer.innerHTML += `
            <div id="${plant.id}" class="card bg-base-100  shadow-sm h-[470px]">
                <figure class="m-5 mb-0 rounded-b-lg">
                    <img src="${plant.image}" class="w-full h-[202px] object-cover"
                        alt="Shoes" />
                </figure>
                <div class="card-body">
                    <h2 id="view-details" class="card-title cursor-pointer hover:text-green-500">${plant.name}</h2>
                    <p class="text-xs text-[#1F2937]">${plant.description}</p>
                    <div class="flex justify-between items-center my-2">
                        <div class="badge badge-soft badge-success">${plant.category}</div>
                        <div class="font-semibold text-[#1F2937]">৳<span>${plant.price}</span></div>
                    </div>
                    <div class="card-actions justify-end">
                        <button class="btn w-full rounded-full bg-[#15803D] text-white font-medium">Add to Cart</button>
                    </div>
                </div>
            </div>
        `
    })

    manageSpinner(false)
}

const loadCategory = async() => {
    try {
        const res = await fetch('https://openapi.programming-hero.com/api/categories')
        const data = await res.json()
        const categories = data.categories
        showCategory(categories)
    } catch (error) {
        console.log(error)
    }
}

const showCategory = (categories) => {
    categories.forEach((cat) => {
        categoryContainer.innerHTML += `       
                <li id="${cat.id}"><button class="btn justify-start w-full border-none bg-transparent text-left hover:text-white hover:bg-[#15803D] font-medium label-btn">${cat.category_name}</button></li>
        `
    })

    categoryContainer.addEventListener('click', (e) => {
        const allLabelLiBtn = document.querySelectorAll('.label-btn')
        allLabelLiBtn.forEach((li) => {
            // console.log(li)
            li.classList.remove('bg-[#15803D]', 'text-white')
            li.classList.add('bg-transparent')

            if(e.target.classList.contains('label-btn')){
                e.target.classList.remove('bg-transparent')
                e.target.classList.add('bg-[#15803D]', 'text-white')


                if(e.target.id === 'all-trees'){
                    loadAllPlants()
                } else{
                    loadPlantsByCategory(e.target.parentNode.id)
                }
            }

        })

    })

}

const loadPlantsByCategory = (categoryID) => {
    manageSpinner(true)
    // console.log(categoryID)

    fetch(`https://openapi.programming-hero.com/api/category/${categoryID}`)
    .then(res => res.json())
    .then(data => {
        showPlantsByCategory(data.plants)
    })
    .catch((error) => console.log(error))
}

const showPlantsByCategory = (plants) => {
    // console.log(plants)

    treeCardContainer.innerHTML = ''
    plants.forEach(plant => {
        // console.log(plant)
         treeCardContainer.innerHTML += `
            <div id="${plant.id}" class="card bg-base-100  shadow-sm h-[470px]">
                <figure class="m-5 mb-0 rounded-b-lg">
                    <img src="${plant.image}" class="w-full h-[202px] object-cover"
                        alt="Shoes" />
                </figure>
                <div class="card-body">
                    <h2 id="view-details" class="card-title cursor-pointer hover:text-green-500">${plant.name}</h2>
                    <p class="text-xs text-[#1F2937]">${plant.description}</p>
                    <div class="flex justify-between items-center my-2">
                        <div class="badge badge-soft badge-success">${plant.category}</div>
                        <div class="font-semibold text-[#1F2937]">৳<span>${plant.price}</span></div>
                    </div>
                    <div class="card-actions justify-end">
                        <button class="btn w-full rounded-full bg-[#15803D] text-white font-medium">Add to Cart</button>
                    </div>
                </div>
            </div>
        `
    })
    manageSpinner(false)
}

treeCardContainer.addEventListener('click', (e) => {
    if(e.target.id === "view-details"){
        handleTreeDetails(e)
    }

    if(e.target.innerText === 'Add to Cart'){
        handleCarts(e)
    }
})

const handleCarts = (e) => {
    const id = e.target.parentNode.parentNode.parentNode.id 
    const title = e.target.parentNode.parentNode.children[0].innerText
    const price = e.target.parentNode.parentNode.children[2].children[1].children[0].innerText

    const existingItem = carts.find(cart => cart.id === id)

    if(existingItem){
        existingItem.quantity += 1
    } else{
        carts.push({
            id : id,
            title : title,
            price : parseInt(price), 
            quantity : 1
        })
    }

    showCarts(carts)
}

const showCarts = (carts) => {
    // console.log(carts)
    cartContainer.innerHTML = ''
    carts.forEach(cart => {
        cartContainer.innerHTML += `
            <div class="bg-[#F0FDF4] flex justify-between items-center mt-5 p-5 rounded-lg">
                <div>
                    <h2 class="font-semibold text-md">${cart.title}</h2>
                    <p class="font-medium text-md text-[#5c5c5c]">৳<span>${cart.price}</span> x ${cart.quantity} </p>
                </div>
                <p onclick="handleDeleteCarts('${cart.id}')" class="text-xl text-gray-400 cursor-pointer"><i class="fa-solid fa-xmark"></i></p>
            </div>
        `

        if(cart){
            totalPrice.classList.remove('hidden')

        }    
    })


    const result = carts.reduce((sum, cart) => {
       return  sum + (cart.price * cart.quantity)
    }, 0)

    calculatePrice.innerText = result
}

const handleDeleteCarts = (cartID) => {
    const item = carts.find(cart => cart.id === cartID)

    if(item && item.quantity > 1){
        item.quantity -= 1
        showCarts(carts)
    } 
    else if(item && item.quantity === 1){
        const filteredCarts = carts.filter(cart => cart.id !== cartID)
        carts = filteredCarts
        showCarts(carts)

        if(carts.length === 0){
            totalPrice.classList.add('hidden')
        }
    }
}

const handleTreeDetails = (e) => {
    const id = e.target.parentNode.parentNode.id
    // console.log(id)

    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then(res => res.json())
    .then(data => {
        showTreeDetails(data.plants)
    })
    .catch(error => {
        console.log(error)
    })
}

const showTreeDetails = (plant) => {
    treeDetailsModal.showModal()
    modalContainer.innerHTML = `
        <h2 class="text-2xl font-bold">${plant.name}</h2>
        <img src="${plant.image}" class="w-full h-[250px] rounded-lg object-cover" alt="">
        <p class="mt-5"><strong>Category:</strong> ${plant.category}</p>
        <p><strong>Price:</strong> ৳<span>${plant.price}</span></p>
        <p><strong>Description:</strong> ${plant.description}</p>
    `
}

loadCategory()
loadAllPlants()