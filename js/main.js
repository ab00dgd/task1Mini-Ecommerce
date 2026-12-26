
// =====================================
// Main Application Module
// =====================================

import {
    fetchProducts,
    getProducts,
    displayProducts,
    filterProducts,
    showProductDetails,
    closeProductDetails
} from "./products.js";

import {
    addToCart,
    changeQuantity,
    removeFromCart,
    initializeCart,
    applyCoupon
} from "./cart.js";

import {
    getWishlist,
    toggleWishlist,
    displayWishlist
} from "./wishlist.js";

import {
    getCurrentUser,
    logoutUser
} from "./auth.js";

let allProducts = [];

// =====================================
// Toast Message
// =====================================

function showToast(message) {

    const toast = document.getElementById("toast-message");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// =====================================
// Authentication UI
// =====================================

function updateAuthUI() {

    const user = getCurrentUser();

    const welcomeUser = document.getElementById("welcome-user");
    const loginLink = document.getElementById("login-link");
    const registerLink = document.getElementById("register-link");
    const logoutButton = document.getElementById("logout-button");

    if (user) {

        if (welcomeUser) {
            welcomeUser.textContent = `Welcome, ${user.name}!`;
            welcomeUser.hidden = false;
        }

        if (loginLink) loginLink.hidden = true;

        if (registerLink) registerLink.hidden = true;

        if (logoutButton) logoutButton.hidden = false;

    } else {

        if (welcomeUser) welcomeUser.hidden = true;

        if (loginLink) loginLink.hidden = false;

        if (registerLink) registerLink.hidden = false;

        if (logoutButton) logoutButton.hidden = true;
    }
}

// Logout Event
const logoutButton = document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        logoutUser();
    });
}

// =====================================
// Refresh Products
// =====================================

function refreshProducts() {

    displayProducts(filterProducts(), getWishlist());

    displayWishlist(allProducts);
}

// =====================================
// Product Events
// =====================================

document.getElementById("product-list").addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const product = allProducts.find(item => item.id === id);

    if (!product) return;

    switch (button.dataset.action) {

        case "add-cart":

            addToCart(product);

            showToast("Product added to cart!");

            break;

        case "details":

            showProductDetails(id);

            break;

        case "wishlist":

            toggleWishlist(id);

            refreshProducts();

            showToast("Wishlist updated!");

            break;
    }
});

// =====================================
// Product Details Add to Cart
// =====================================

const productDetails = document.getElementById("product-details");

if (productDetails) {

    productDetails.addEventListener("click", event => {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        if (button.dataset.action === "add-cart") {

            const id = Number(button.dataset.id);

            const product = allProducts.find(item => item.id === id);

            if (product) {

                addToCart(product);

                showToast("Product added to cart!");

                closeProductDetails();
            }
        }
    });
}

// =====================================
// Cart Events
// =====================================

document.getElementById("cart-items").addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    switch (button.dataset.action) {

        case "cart-plus":

            changeQuantity(id, 1);

            break;

        case "cart-minus":

            changeQuantity(id, -1);

            break;

        case "remove-cart":

            removeFromCart(id);

            showToast("Product removed!");

            break;
    }
});

// =====================================
// Wishlist Events
// =====================================

document.getElementById("wishlist-items").addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "add-cart") {

        const product = allProducts.find(item => item.id === id);

        if (product) {

            addToCart(product);

            showToast("Product added to cart!");
        }
    }

    if (button.dataset.action === "wishlist") {

        toggleWishlist(id);

        refreshProducts();

        showToast("Wishlist updated!");
    }
});

// =====================================
// Search, Category and Sorting
// =====================================

document.getElementById("search-input").addEventListener("input", refreshProducts);

document.getElementById("category-filter").addEventListener("change", refreshProducts);

document.getElementById("sort-filter").addEventListener("change", refreshProducts);

// =====================================
// Product Modal
// =====================================

document.getElementById("close-modal").addEventListener("click", closeProductDetails);

document.getElementById("product-modal").addEventListener("click", event => {

    if (event.target.id === "product-modal") {

        closeProductDetails();
    }
});

// =====================================
// Coupon
// =====================================

document.getElementById("apply-coupon").addEventListener("click", applyCoupon);

// =====================================
// Contact Form
// =====================================

document.getElementById("contact-form").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("form-message");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message || !emailPattern.test(email)) {

        formMessage.textContent = "Please enter valid information!";

        formMessage.style.color = "red";

        return;
    }

    formMessage.textContent =
        "Thank you! Your message was submitted successfully.";

    formMessage.style.color = "green";

    event.target.reset();
});

// =====================================
// Load Products
// =====================================

async function initializeApp() {

    const loading = document.getElementById("loading-message");

    const error = document.getElementById("error-message");

    try {

        loading.hidden = false;

        error.textContent = "";

        allProducts = await fetchProducts();

        loading.hidden = true;

        initializeCart();

        refreshProducts();

        updateAuthUI();

    } catch (err) {

        loading.hidden = true;

        error.textContent =
            "Unable to load products. Please refresh the page.";

        console.error(err);
    }
}

// Start Application
initializeApp();
