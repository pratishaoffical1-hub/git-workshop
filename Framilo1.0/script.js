/* PRODUCT DATA */
const products = [
    {
        name: "Fresh Organic Tomatoes",
        category: "Vegetables",
        farmer: "Sishan Baniya",
        farm: "Green Valley Farm",
        price: 100,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Organic Leafy Greens",
        category: "Vegetables",
        farmer: "Ramhari Bhattari",
        farm: "Hillside Gardens",
        price: 50,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: " Hen Eggs",
        category: "Poultry",
        farmer: "Chandra Syangtan",
        farm: "Green Valley Farm",
        price: 500,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Fresh Red Apples",
        category: "Fruits",
        farmer: "Sarah Green",
        farm: "Shreemaya Thakuri",
        price: 200,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Fresh Carrots",
        category: "Vegetables",
        farmer: "Sishan Baniya",
        farm: "Happy Fields",
        price: 100,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Fresh Strawberries",
        category: "Fruits",
        farmer: "ShreeMaya Thakuri ",
        farm: "Sarah Green",
        price: 200,
        rating: 5,
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Organic Potatoes",
        category: "Vegetables",
        farmer: "Sishan Baniya",
        farm: "Happy Fields",
        price: 99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Fresh Oranges",
        category: "Fruits",
        farmer: "ShreeMaya Thakuri",
        farm: "Green Valley Farm",
        price: 200,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Organic Cucumbers",
        category: "Vegetables",
        farmer: "Chandra Syangtan",
        farm: "Hillside Gardens",
        price: 100,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: " Ducks  Eggs",
        category: "Poultry",
        farmer: "Chandra Syangtan",
        farm: "Green Valley Farm",
        price: 500,
        rating: 4.9,
        image: "https://media.istockphoto.com/id/625802924/photo/duck-and-hen-eggs.webp?a=1&b=1&s=612x612&w=0&k=20&c=Tq53prP0uV_rADkZHB976QZWUNGFZLH1_--1MHtJNfA="
    },

     {
        name: " Quail Eggs",
        category: "Poultry",
        farmer: "Chandra Syangtan",
        farm: "Green Valley Farm",
        price: 500,
        rating: 4.9,
        image: "https://media.istockphoto.com/id/1227608768/photo/quail-eggs.jpg?s=2048x2048&w=is&k=20&c=UEw7d6odJfimMlJ5fA-s5PnvwJXaia5ebbkD0R-UNiM="
    },

     {
        name: " Fresh Cauliflower",
        category: "Vegetables",
        farmer: "Sishan Baniya",
        farm: "Green Valley Farm",
        price: 200,
        rating: 5,
        image: "https://images.unsplash.com/photo-1566842600175-97dca489844f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F1bGlmbG93ZXJ8ZW58MHx8MHx8fDA%3D"
    },


];


/* CART */

// Products currently in cart
let cart = [];

// Cart number
const cartCount = document.getElementById("cartCount");

// Notification elements
const cartNotification =
    document.getElementById("cartNotification");

const notificationText =
    document.getElementById("notificationText");

/* CART PANEL ELEMENTS */

const cartIcon = document.getElementById("cartIcon");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsBox = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");


/* UPDATE CART NUMBER */

function updateCartCount() {

    // Add up the quantity of every item,
    // not just the number of different items
    const totalItems = cart.reduce(function(sum, item) {

        return sum + item.quantity;

    }, 0);

    cartCount.textContent = totalItems;

}


/* RENDER CART PANEL */

function renderCart() {

    // Empty cart message
    if (cart.length === 0) {

        cartItemsBox.innerHTML = `
            <p class="cart-empty">Your cart is empty.</p>
        `;

        cartTotalEl.textContent = "Rs.0.00";

        checkoutBtn.disabled = true;

        return;

    }

    checkoutBtn.disabled = false;


    // Build HTML for every item in the cart
    cartItemsBox.innerHTML = cart.map(function(item) {

        return `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <span class="cart-item-price">
                        Rs.${item.price.toFixed(2)}
                    </span>

                    <div class="qty-controls">

                        <button class="qty-minus" data-name="${item.name}">
                            <i class="fa-solid fa-minus"></i>
                        </button>

                        <span>${item.quantity}</span>

                        <button class="qty-plus" data-name="${item.name}">
                            <i class="fa-solid fa-plus"></i>
                        </button>

                    </div>

                </div>

                <button class="remove-item-btn" data-name="${item.name}">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;

    }).join("");


    // Calculate total price
    const total = cart.reduce(function(sum, item) {

        return sum + (item.price * item.quantity);

    }, 0);

    cartTotalEl.textContent = "Rs." + total.toFixed(2);


    // Hook up quantity + remove buttons
    // (must be done after innerHTML is rebuilt)

    cartItemsBox.querySelectorAll(".qty-plus").forEach(function(btn) {

        btn.addEventListener("click", function() {

            changeQuantity(btn.dataset.name, 1);

        });

    });

    cartItemsBox.querySelectorAll(".qty-minus").forEach(function(btn) {

        btn.addEventListener("click", function() {

            changeQuantity(btn.dataset.name, -1);

        });

    });

    cartItemsBox.querySelectorAll(".remove-item-btn").forEach(function(btn) {

        btn.addEventListener("click", function() {

            removeFromCart(btn.dataset.name);

        });

    });

}


/* CHANGE ITEM QUANTITY */

function changeQuantity(name, amount) {

    const item = cart.find(function(item) {

        return item.name === name;

    });

    if (!item) return;

    item.quantity += amount;

    // Remove item completely if quantity drops to 0
    if (item.quantity <= 0) {

        removeFromCart(name);

        return;

    }

    updateCartCount();

    renderCart();

}


/* REMOVE ITEM FROM CART */

function removeFromCart(name) {

    cart = cart.filter(function(item) {

        return item.name !== name;

    });

    updateCartCount();

    renderCart();


    // Reset the "Added" button back to "Add" on the shop
    // page, if that product card is currently displayed

    const matchingButton = document.querySelector(
        `.add-btn[data-name="${name}"]`
    );

    if (matchingButton) {

        matchingButton.innerHTML = `
            <i class="fa-solid fa-cart-shopping"></i>
            Add
        `;

        matchingButton.classList.remove("added");

        matchingButton.disabled = false;

    }

}


/* OPEN / CLOSE CART PANEL */

function openCart() {

    cartPanel.classList.add("open");

    cartOverlay.classList.add("show");

}

function closeCart() {

    cartPanel.classList.remove("open");

    cartOverlay.classList.remove("show");

}

cartIcon.addEventListener("click", openCart);

closeCartBtn.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


/* CHECKOUT (demo only) */

checkoutBtn.addEventListener("click", function() {

    showNotification("Order placed! Thank you for shopping with Farmilo.");

    // Reset every "Added" button on the current grid
    document.querySelectorAll(".add-btn.added").forEach(function(btn) {

        btn.innerHTML = `
            <i class="fa-solid fa-cart-shopping"></i>
            Add
        `;

        btn.classList.remove("added");

        btn.disabled = false;

    });

    cart = [];

    updateCartCount();

    renderCart();

    closeCart();

});


/* SHOW NOTIFICATION */

function showNotification(message) {

    notificationText.textContent = message;

    cartNotification.classList.add("show");


    setTimeout(function() {

        cartNotification.classList.remove("show");

    }, 2500);

}

/* GET HTML ELEMENTS */

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const farmerFilter = document.getElementById("farmerFilter");

const sortFilter = document.getElementById("sortFilter");

const productCount = document.getElementById("productCount");


/* DISPLAY PRODUCTS */

function displayProducts(productList) {

    // Clear old products
    productGrid.innerHTML = "";
    // If there are no products
    if (productList.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                No products found.
            </div>
        `;

        productCount.textContent = "Showing 0 products";

        return;
    }


    // Display number of products
    productCount.textContent =
        `Showing ${productList.length} products`;


    // Create every product card
    productList.forEach(function(product) {

        const card = document.createElement("div");

        card.classList.add("product-card");


        card.innerHTML = `

            <!-- Product Image -->

            <div class="image-container">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <span class="category">
                    ${product.category}
                </span>


                <button class="favorite-btn">

                    <i class="fa-regular fa-heart"></i>

                </button>

            </div>


            <!-- Product Information -->

            <div class="product-info">

                <h3 class="product-name">
                    ${product.name}
                </h3>


                <div class="rating">

                    <i class="fa-solid fa-star"></i>

                    <span>
                        ${product.rating}
                    </span>

                </div>


                <div class="farmer">

                    <i class="fa-solid fa-location-dot"></i>

                    <span>
                        ${product.farmer} · ${product.farm}
                    </span>

                </div>


                <div class="product-bottom">

                    <span class="price">
                        RS.${product.price.toFixed(2)}
                    </span>


                    <button class="add-btn" data-name="${product.name}">

                        <i class="fa-solid fa-cart-shopping"></i>

                        Add

                    </button>

                </div>

            </div>
        `;

        /* FAVORITE BUTTON */

        const favoriteButton =
            card.querySelector(".favorite-btn");

        favoriteButton.addEventListener("click", function() {

            favoriteButton.classList.toggle("active");


            const heart =
                favoriteButton.querySelector("i");


            heart.classList.toggle("fa-regular");

            heart.classList.toggle("fa-solid");

        });


     /*ADD TO CART BUTTON*/

const addButton =
    card.querySelector(".add-btn");


addButton.addEventListener("click", function() {

    // Check whether product is already in cart

    const alreadyInCart = cart.some(function(item) {

        return item.name === product.name;

    });


    // If already added
    if (alreadyInCart) {

        showNotification(
            product.name + " is already in your cart!"
        );

        return;

    }


    // Add product to cart (with a starting quantity of 1)

    cart.push(Object.assign({}, product, { quantity: 1 }));


    // Update number on cart

    updateCartCount();


    // Redraw the cart panel so it's up to date
    // next time it's opened

    renderCart();


    // Change button

    addButton.innerHTML = `
        <i class="fa-solid fa-check"></i>
        Added
    `;


    addButton.classList.add("added");


    // Disable button

    addButton.disabled = true;


    // Notification

    showNotification(
        product.name + " added to cart!"
    );

});


        // Add card to the page
        productGrid.appendChild(card);

    });

}


/* FILTER PRODUCTS*/

function filterProducts() {

    // Get search text
    const searchText =
        searchInput.value.toLowerCase();


    // Get selected category
    const selectedCategory =
        categoryFilter.value;


    // Get selected farmer
    const selectedFarmer =
        farmerFilter.value;


    // Filter products
    let filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||

            product.farmer.toLowerCase().includes(searchText) ||

            product.farm.toLowerCase().includes(searchText);


        const matchesCategory =
            selectedCategory === "all" ||

            product.category === selectedCategory;


        const matchesFarmer =
    selectedFarmer === "all" ||
    product.farmer.trim().toLowerCase() === selectedFarmer.trim().toLowerCase();

        return (
            matchesSearch &&
            matchesCategory &&
            matchesFarmer
        );

    });


    /* SORT PRODUCTS*/

    const sortValue = sortFilter.value;


    if (sortValue === "low") {

        filteredProducts.sort(function(a, b) {

            return a.price - b.price;

        });

    }

    if (sortValue === "high") {

        filteredProducts.sort(function(a, b) {

            return b.price - a.price;

        });

    }


    if (sortValue === "rating") {

        filteredProducts.sort(function(a, b) {

            return b.rating - a.rating;

        });

    }


    // Display final products
    displayProducts(filteredProducts);

}


/*EVENT LISTENERS*/


// Search while typing

searchInput.addEventListener(
    "input",
    filterProducts
);

// Category changed
categoryFilter.addEventListener(
    "change",
    filterProducts
);

// Farmer changed
farmerFilter.addEventListener(
    "change",
    filterProducts
);

// Sort changed
sortFilter.addEventListener(
    "change",
    filterProducts
);

/* INITIAL DISPLAY*/

displayProducts(products);