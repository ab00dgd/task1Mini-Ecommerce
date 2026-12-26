
// =====================================
// Products Module
// =====================================

let products = [];

// Fetch Products Using API
export async function fetchProducts() {

    try {

        const response = await fetch("./products.json");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        return products;

    } catch (error) {

        console.error("Products Error:", error);

        throw error;
    }
}

// Get All Products
export function getProducts() {
    return products;
}

// Display Products
export function displayProducts(productsArray, wishlist = []) {

    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    if (productsArray.length === 0) {

        productList.innerHTML =
            '<p class="empty-cart">No products found!</p>';

        return;
    }

    productsArray.map(function(product) {

        const isFavorite = wishlist.includes(product.id);

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.src='images/watch.jpg'"
            >

            <h3>${product.name}</h3>

            <p>Price: $${product.price}</p>

            <p>Category: ${product.category}</p>

            <div class="product-actions">

                <button data-action="add-cart" data-id="${product.id}">
                    Add to Cart
                </button>

                <button data-action="details" data-id="${product.id}">
                    View Details
                </button>

                <button data-action="wishlist" data-id="${product.id}">
                    ${isFavorite ? "❤️ Remove Favorite" : "♡ Add to Wishlist"}
                </button>

            </div>
        `;

        productList.appendChild(card);

    });

}

// Search, Category Filter and Sorting
export function filterProducts() {

    const searchInput = document.getElementById("search-input");

    const categoryFilter = document.getElementById("category-filter");

    const sortFilter = document.getElementById("sort-filter");

    const searchValue = searchInput.value.toLowerCase();

    const categoryValue = categoryFilter.value;

    const sortValue = sortFilter.value;

    let filtered = products.filter(function(product) {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            product.category === categoryValue;

        return matchesName && matchesCategory;

    });

    if (sortValue === "low") {

        filtered.sort((a, b) => a.price - b.price);

    } else if (sortValue === "high") {

        filtered.sort((a, b) => b.price - a.price);

    }

    return filtered;
}

// Show Product Details
export function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === Number(productId);
    });

    if (!product) return;

    const modal = document.getElementById("product-modal");

    const details = document.getElementById("product-details");

    details.innerHTML = `
        <img
            src="${product.image}"
            alt="${product.name}"
            style="width:100%;max-width:300px;border-radius:10px;"
        >

        <h2>${product.name}</h2>

        <p>Price: $${product.price}</p>

        <p>Category: ${product.category}</p>

        <p>${product.description}</p>

        <button data-action="add-cart" data-id="${product.id}">
            Add to Cart
        </button>
    `;

    modal.hidden = false;
}

// Close Product Details
export function closeProductDetails() {

    const modal = document.getElementById("product-modal");

    if (modal) {
        modal.hidden = true;
    }

}
