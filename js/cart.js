document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.cart-page')) {
        displayCartItems();
    }
    
    if (document.querySelector('.checkout-page')) {
        const checkoutForm = document.getElementById('checkout-form');
        checkoutForm.addEventListener('submit', handleCheckout);
    }
});

function displayCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items-container');
    const cartSummary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        cartSummary.style.display = 'none';
        return;
    }

    cartSummary.style.display = 'block';
    let cartHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-actions">
                    <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="item-quantity">
                    <p>Total: ₹${itemTotal.toFixed(2)}</p>
                    <button class="btn-remove" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
    });

    cartContainer.innerHTML = cartHTML;
    
    // Update summary
    cartSummary.innerHTML = `
        <h2>Cart Summary</h2>
        <p>Subtotal: <strong>₹${subtotal.toFixed(2)}</strong></p>
        <a href="checkout.html" class="btn">Proceed to Checkout</a>
    `;

    // Add event listeners for quantity changes and remove buttons
    document.querySelectorAll('.item-quantity').forEach(input => {
        input.addEventListener('change', updateQuantity);
    });
    document.querySelectorAll('.btn-remove').forEach(button => {
        button.addEventListener('click', removeItem);
    });
}

function updateQuantity(event) {
    const productId = parseInt(event.target.getAttribute('data-id'));
    const newQuantity = parseInt(event.target.value);
    let cart = JSON.parse(localStorage.getItem('cart'));

    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1 && newQuantity > 0) {
        cart[itemIndex].quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCartItems(); // Re-render the cart
        updateCartCount();
    }
}

function removeItem(event) {
    const productId = parseInt(event.target.getAttribute('data-id'));
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems(); // Re-render the cart
    updateCartCount();
}

function handleCheckout(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    // Simple validation
    if (!name) {
        alert('Please fill out all required fields.');
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Simulate order placement
    const order = {
        orderId: Date.now(), // Simple unique ID
        customerName: name,
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
    
    // Store order and clear cart
    localStorage.setItem('latestOrder', JSON.stringify(order));
    localStorage.removeItem('cart');
    
    // Redirect to confirmation page
    window.location.href = 'order.html';
}
