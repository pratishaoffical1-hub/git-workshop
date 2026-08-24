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
        name: "Farm Fresh Eggs",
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
        farmer: "ShreeMaya ",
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
        farmer: "ShreeMaya",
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


/* UPDATE CART NUMBER */

function updateCartCount() {

    cartCount.textContent = cart.length;

}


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


                    <button class="add-btn">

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


    // Add product to cart

    cart.push(product);


    // Update number on cart

    updateCartCount();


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

            product.farmer === selectedFarmer;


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

let cart = JSON.parse(localStorage.getItem("farmiloCart") || "[]");
const FREE_DELIVERY = 3000;
const DELIVERY_FEE = 100;

function save() {
    localStorage.setItem("farmiloCart", JSON.stringify(cart));
}

function money(value) {
    return `Rs. ${Number(value).toFixed(2)}`;
}

function renderCart() {
    const box = document.getElementById("cartItems");
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartTitleCount").textContent = `(${itemCount})`;

    if (!cart.length) {
        box.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <h2>Your cart is empty</h2>
                <p>Add fresh products from the Farmilo shop.</p>
                <a href="index.php" class="continue-button">Continue Shopping</a>
            </div>`;
    } else {
        box.innerHTML = cart.map((item, index) => `
            <article class="cart-item">
                <div class="cart-product-image">
                    ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">` : `<i class="fa-solid fa-seedling"></i>`}
                </div>
                <div class="cart-product-info">
                    <h3>${escapeHtml(item.name)}</h3>
                    <p>by ${escapeHtml(item.farmer)}</p>
                    <div class="quantity-control">
                        <button onclick="changeQty(${index}, -1)" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQty(${index}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeItem(${index})" aria-label="Remove item"><i class="fa-regular fa-trash-can"></i></button>
                <strong class="cart-item-price">${money(item.price * item.quantity)}</strong>
            </article>
        `).join("");
    }

    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    document.getElementById("subtotal").textContent = money(subtotal);
    document.getElementById("delivery").textContent = delivery === 0 ? "FREE" : money(delivery);
    document.getElementById("total").textContent = money(total);
    document.getElementById("deliveryMessage").textContent = subtotal >= FREE_DELIVERY
        ? "You qualify for free delivery!"
        : `Free delivery on orders over Rs. ${FREE_DELIVERY.toLocaleString()}`;
}

function changeQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    save();
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    save();
    renderCart();
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (!cart.length) {
        alert("Your cart is empty.");
        return;
    }
    alert("Checkout page can be connected to your order/payment system next.");
});

renderCart();
