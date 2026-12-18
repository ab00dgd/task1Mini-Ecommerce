
 // ===============================
 // 1. Products Array
 // ===============================

const products = [
    {
        id: 1,
        name: "Smart Watch",
        price: 50,
        category: "Electronics",
        image: "images/watch.jpg"
    },
    {
        id: 2,
        name: "Headphones",
        price: 30,
        category: "Electronics",
        image: "images/headphones.jpg"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 40,
        category: "Fashion",
        image: "images/shoes.jpg"
    },
    {
        id: 4,
        name: "T-Shirt",
        price: 20,
        category: "Fashion",
        image: "images/tshirt.jpg"
    },
    {
        id: 5,
        name: "Laptop",
        price: 500,
        category: "Electronics",
        image: "images/laptop.jpg"
    },
    {
        id: 6,
        name: "Backpack",
        price: 35,
        category: "Accessories",
        image: "images/Backpack.jpg"
    }
];


// ===============================
// 2. Shopping Cart Array
// ===============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===============================
// 3. HTML Elements
// ===============================

const productList = document.getElementById("product-list");

const cartItems = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");


// ===============================
// 4. Display Products
// ===============================

function displayProducts(productsArray) {

    productList.innerHTML = "";

    if (productsArray.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    productsArray.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <p>Category: ${product.category}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(productCard);

    });
}


// ===============================
// 5. Add Product To Cart
// ===============================

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();

   showToast("Product added to cart successfully!");
}


// ===============================
// 6. Display Shopping Cart
// ===============================

function displayCart() {

    cartItems.innerHTML = "";

    localStorage.setItem("cart", JSON.stringify(cart));
    cart.forEach(function(product) {

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <h3>${product.name}</h3>

            <p>Price: $${product.price}</p>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${product.id}, -1)">
                    -
                </button>

                <span>${product.quantity}</span>

                <button onclick="changeQuantity(${product.id}, 1)">
                    +
                </button>

            </div>

            <button onclick="removeFromCart(${product.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

    updateCartTotal();

}


// ===============================
// 7. Change Product Quantity
// ===============================

function changeQuantity(productId, amount) {

    const product = cart.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    displayCart();

}


// ===============================
// 8. Remove Product From Cart
// ===============================

function removeFromCart(productId) {

    cart = cart.filter(function(product) {
        return product.id !== productId;
    });

    displayCart();

}


// ===============================
// 9. Update Cart Total
// ===============================

function updateCartTotal() {

    let total = 0;

    let count = 0;

    cart.forEach(function(product) {

        total += product.price * product.quantity;

        count += product.quantity;

    });

    cartTotal.textContent = total;

    cartCount.textContent = count;

}


// ===============================
// 10. Search Products
// ===============================

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", filterProducts);


// ===============================
// 11. Category Filter
// ===============================

const categoryFilter = document.getElementById("category-filter");

categoryFilter.addEventListener("change", filterProducts);


// ===============================
// 12. Filter Products Function
// ===============================

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const categoryValue = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {

        const matchesName = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            product.category === categoryValue;

        return matchesName && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// ===============================
// 13. Show Products
// ===============================

displayProducts(products);

displayCart();

// ===============================
// 14. Contact Form Validation
// ===============================

const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const messageInput = document.getElementById("message");

const formMessage = document.getElementById("form-message");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const message = messageInput.value.trim();


    // Check Empty Fields

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields!";

        formMessage.style.color = "red";

        return;
    }


    // Check Email Format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email!";

        formMessage.style.color = "red";

        return;
    }


    // Success Message

    formMessage.textContent =
        "Thank you! Your message was submitted successfully.";

    formMessage.style.color = "green";


    // Clear Form

    contactForm.reset();

});

function showToast(message) {
    const toast = document.getElementById("toast-message");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2000);
}