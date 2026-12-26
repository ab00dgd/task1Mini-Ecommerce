
// =====================================
// Shopping Cart Module
// =====================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let discount = 0;

const SHIPPING_COST = 10;
const FREE_SHIPPING_LIMIT = 100;

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Get Cart
export function getCart() {
    return cart;
}

// Add Product
export function addToCart(product) {

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

}

// Change Quantity
export function changeQuantity(productId, amount) {

    const product = cart.find(item => item.id === Number(productId));

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    displayCart();
}

// Remove Product
export function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== Number(productId));

    saveCart();
    displayCart();
}

// Calculate Subtotal
export function calculateSubtotal() {

    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

}

// Display Cart
export function displayCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const subtotalElement = document.getElementById("cart-subtotal");

    const shippingElement = document.getElementById("shipping-cost");

    const discountElement = document.getElementById("discount-amount");

    const totalElement = document.getElementById("cart-total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is empty!
            </p>
        `;

    }

    cart.forEach(item => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <h3>${item.name}</h3>

            <p>Price: $${item.price.toFixed(2)}</p>

            <div class="quantity-controls">

                <button data-action="cart-minus" data-id="${item.id}">-</button>

                <span>${item.quantity}</span>

                <button data-action="cart-plus" data-id="${item.id}">+</button>

            </div>

            <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>

            <button data-action="remove-cart" data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

    const subtotal = calculateSubtotal();

    const shipping = cart.length === 0
        ? 0
        : subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (count, item) => count + item.quantity, 0
        );
    }

    if (subtotalElement) {
        subtotalElement.textContent = subtotal.toFixed(2);
    }

    if (shippingElement) {
        shippingElement.textContent = shipping.toFixed(2);
    }

    if (discountElement) {
        discountElement.textContent = discount.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent =
            Math.max(0, subtotal + shipping - discount).toFixed(2);
    }

    saveCart();

}

// Coupon Code
export function applyCoupon() {

    const input = document.getElementById("coupon-input");

    const message = document.getElementById("coupon-message");

    if (cart.length === 0) {
        message.textContent = "Your cart is empty!";
        message.style.color = "red";
        return;
    }

    const code = input.value.trim().toUpperCase();

    if (code === "ABOOD10") {

        discount = calculateSubtotal() * 0.10;

        message.textContent = "10% discount applied successfully!";

        message.style.color = "green";

    } else {

        discount = 0;

        message.textContent = "Invalid coupon code!";

        message.style.color = "red";

    }

    displayCart();

}

// Get Final Total
export function getFinalTotal() {

    const subtotal = calculateSubtotal();

    const shipping = cart.length === 0
        ? 0
        : subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;

    return Math.max(0, subtotal + shipping - discount);

}

// Initial Display
export function initializeCart() {
    displayCart();
}
