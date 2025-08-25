// This file contains shared JavaScript logic for all pages.

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    checkLoginStatus();

    // Specific logic for the homepage to display featured products
    if (document.getElementById('featured-product-grid')) {
        displayFeaturedProducts();
    }
});

/**
 * Checks localStorage for user data to determine login status.
 * Updates the 'Login' link to 'Logout' if the user is logged in.
 */
function checkLoginStatus() {
    const authLink = document.getElementById('auth-link');
    const user = localStorage.getItem('loggedInUser');

    if (user) {
        authLink.textContent = 'Logout';
        authLink.href = '#'; // Prevent navigation
        authLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Clear user from localStorage
            localStorage.removeItem('loggedInUser');
            // Update UI
            checkLoginStatus(); 
            // Optional: Redirect to home or login page
            window.location.href = 'index.html';
        });
    } else {
        authLink.textContent = 'Login';
        authLink.href = 'login.html';
    }
}

/**
 * Updates the cart item count in the header.
 * Reads the cart from localStorage and displays the total number of items.
 */
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    // Retrieve cart from localStorage, or initialize an empty array if not present
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Calculate total quantity of items in the cart
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
}


/**
 * Fetches product data from products.json and displays a few featured products.
 */
async function displayFeaturedProducts() {
    try {
        const response = await fetch('data/products.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const products = await response.json();
        const productGrid = document.getElementById('featured-product-grid');
        
        // Display the first 4 products as "featured"
        const featured = products.slice(0, 4);

        featured.forEach(product => {
            const productCard = `
                <div class="product-card">
                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}" class="product-card-img">
                        <div class="product-card-body">
                            <h3 class="product-card-title">${product.name}</h3>
                            <p class="product-card-price" >₹${product.price.toFixed(2)}</p>
                        </div>
                    </a>
                </div>
            `;
            productGrid.innerHTML += productCard;
        });

    } catch (error) {
        console.error("Failed to fetch or display featured products:", error);
        document.getElementById('featured-product-grid').innerHTML = '<p>Could not load products. Please try again later.</p>';
    }
}
