document.addEventListener('DOMContentLoaded', () => {
    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id')); // Ensure it's a number
    
    if (!productId) {
        document.getElementById('product-detail-container').innerHTML = '<p>Product not found.</p>';
        return;
    }

    // Fetch product data and display details
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.id === productId);
            if (product) {
                displayProductDetails(product);
            } else {
                document.getElementById('product-detail-container').innerHTML = '<p>Product not found.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching product details:', error);
            document.getElementById('product-detail-container').innerHTML = '<p>Error loading product details.</p>';
        });
});

function displayProductDetails(product) {
    const container = document.getElementById('product-detail-container');
    container.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <p>${product.description}</p>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <div class="quantity-selector">
                    <label for="quantity">Quantity:</label>
                    <input type="number" id="quantity" value="1" min="1">
                </div>
                <button id="add-to-cart-btn" class="btn">Add to Cart</button>
            </div>
        </div>
    `;

    // Add event listener to the "Add to Cart" button
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        addToCart(product);
    });
}

function addToCart(product) {
    const quantity = parseInt(document.getElementById('quantity').value);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product is already in the cart
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex > -1) {
        // Update quantity
        cart[existingProductIndex].quantity += quantity;
    } else {
        // Add new product
        cart.push({ ...product, quantity: quantity });
    }
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count in header
    updateCartCount();

    alert(`${quantity} x ${product.name} added to cart!`);
}
