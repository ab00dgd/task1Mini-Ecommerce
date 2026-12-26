
// =====================================
// Checkout Module
// =====================================

import {
    getCart,
    calculateSubtotal,
    getFinalTotal
} from "./cart.js";

import {
    getCurrentUser
} from "./auth.js";

// =====================================
// Check Login
// =====================================

const currentUser = getCurrentUser();

const message = document.getElementById("order-message");

if (!currentUser) {

    message.textContent = "Please login before placing an order.";

    message.style.color = "red";

    setTimeout(function() {
        window.location.href = "login.html";
    }, 2000);

}

// =====================================
// Fill Customer Information
// =====================================

if (currentUser) {

    document.getElementById("customer-name").value =
        currentUser.name;

    document.getElementById("customer-email").value =
        currentUser.email;
}

// =====================================
// Display Order Summary
// =====================================

function displayOrderSummary() {

    const cart = getCart();

    const summary = document.getElementById("order-summary");

    if (cart.length === 0) {

        summary.innerHTML = "<p>Your cart is empty!</p>";

        return;
    }

    let html = "<h3>Order Summary</h3>";

    cart.forEach(function(item) {

        html += `
            <p>
                ${item.name} x ${item.quantity}
                - $${(item.price * item.quantity).toFixed(2)}
            </p>
        `;

    });

    html += `
        <hr>
        <p>Subtotal: $${calculateSubtotal().toFixed(2)}</p>
        <h3>Final Total: $${getFinalTotal().toFixed(2)}</h3>
    `;

    summary.innerHTML = html;
}

// =====================================
// Handle Checkout
// =====================================

const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const cart = getCart();

    if (!currentUser) {

        message.textContent = "Please login first.";

        message.style.color = "red";

        return;
    }

    if (cart.length === 0) {

        message.textContent = "Your cart is empty!";

        message.style.color = "red";

        return;
    }

    const order = {

        id: Date.now(),

        customerName:
            document.getElementById("customer-name").value.trim(),

        email:
            document.getElementById("customer-email").value.trim(),

        address:
            document.getElementById("customer-address").value.trim(),

        phone:
            document.getElementById("customer-phone").value.trim(),

        paymentMethod:
            document.getElementById("payment-method").value,

        items: cart,

        subtotal: calculateSubtotal(),

        total: getFinalTotal(),

        date: new Date().toLocaleString()

    };

    // Save Order
    const orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    // Clear Cart
    localStorage.removeItem("cart");

    localStorage.removeItem("couponDiscount");

    // Show Success Message
    message.innerHTML = `
        <h3 style="color:green;">
            Order placed successfully!
        </h3>

        <p>Thank you for shopping with Abood Store.</p>

        <p>Order Number: ${order.id}</p>

        <p>Total Paid: $${order.total.toFixed(2)}</p>
    `;

    checkoutForm.reset();

    document.getElementById("order-summary").innerHTML = "";

});

// =====================================
// Initialize Checkout
// =====================================

displayOrderSummary();
