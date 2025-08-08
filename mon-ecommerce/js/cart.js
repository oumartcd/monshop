document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('cart-items')) {
        loadCartItems();
        setupCartEventListeners();
    }
    updateCartCount();
    setupChat();
});

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Votre panier est vide</p>';
        subtotalElement.textContent = '0.00 €';
        totalElement.textContent = '0.00 €';
        document.getElementById('checkout-btn').disabled = true;
        return;
    }
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <img src="images/${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price.toFixed(2)} €</div>
            </div>
            <div class="cart-item-actions">
                <input type="number" min="1" value="${item.quantity}" class="item-quantity" data-id="${item.id}">
                <span class="remove-item" data-id="${item.id}">✖</span>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    subtotalElement.textContent = `${subtotal.toFixed(2)} €`;
    totalElement.textContent = `${subtotal.toFixed(2)} €`;
}

function setupCartEventListeners() {
    // Gestion du changement de quantité
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('item-quantity')) {
            const productId = e.target.getAttribute('data-id');
            const newQuantity = parseInt(e.target.value);
            
            if (newQuantity > 0) {
                updateCartItemQuantity(productId, newQuantity);
            } else {
                e.target.value = 1;
            }
        }
    });
    
    // Gestion de la suppression d'article
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-item')) {
            const productId = e.target.getAttribute('data-id');
            removeCartItem(productId);
        }
    });
    
    // Gestion du bouton de commande
    document.getElementById('checkout-btn').addEventListener('click', function() {
        alert('Fonctionnalité de paiement non implémentée dans cette démo.');
    });
}

function updateCartItemQuantity(productId, newQuantity) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id == productId);
    
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

function removeCartItem(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id != productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}