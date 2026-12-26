
// =====================================
// Wishlist Module
// =====================================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Save Wishlist
function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Get Wishlist
export function getWishlist() {
    return wishlist;
}

// Add or Remove Favorite
export function toggleWishlist(productId) {

    productId = Number(productId);

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);

    } else {

        wishlist.push(productId);

    }

    saveWishlist();

}

// Display Wishlist
export function displayWishlist(products) {

    const container = document.getElementById("wishlist-items");

    if (!container) return;

    container.innerHTML = "";

    if (wishlist.length === 0) {

        container.innerHTML = `
            <p class="empty-cart">
                Your wishlist is empty! ❤️
            </p>
        `;

        return;
    }

    const favoriteProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    favoriteProducts.forEach(product => {

        const div = document.createElement("div");

        div.className = "product-card";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Price: $${product.price}</p>

            <button data-action="add-cart" data-id="${product.id}">
                Add to Cart
            </button>

            <button data-action="wishlist" data-id="${product.id}">
                Remove Favorite ❤️
            </button>
        `;

        container.appendChild(div);

    });

}
