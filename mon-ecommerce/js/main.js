// Chargement des produits
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupChat();
});

function loadProducts() {
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            displayProducts(products);
        })
        .catch(error => console.error('Error loading products:', error));
}

function displayProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="images/${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="price">${product.price.toFixed(2)} €</div>
                <button class="btn-primary view-details" data-id="${product.id}">Voir détails</button>
            </div>
        `;
        container.appendChild(productCard);
    });

    // Gestion du clic sur "Voir détails"
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            window.location.href = `product.html?id=${productId}`;
        });
    });
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

function setupChat() {
    const openChatBtn = document.querySelector('.open-chat');
    const chatBox = document.querySelector('.chat-box');
    const closeChatBtn = document.querySelector('.close-chat');
    const sendMessageBtn = document.getElementById('send-message');
    const userMessageInput = document.getElementById('user-message');

    openChatBtn.addEventListener('click', () => {
        chatBox.style.display = 'flex';
    });

    closeChatBtn.addEventListener('click', () => {
        chatBox.style.display = 'none';
    });

    sendMessageBtn.addEventListener('click', sendMessage);
    userMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Charger les messages existants
    loadChatMessages();
}

function sendMessage() {
    const userMessageInput = document.getElementById('user-message');
    const message = userMessageInput.value.trim();
    
    if (message) {
        const chatMessages = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message user-message';
        messageElement.textContent = message;
        chatMessages.appendChild(messageElement);
        
        // Sauvegarder le message
        saveMessage(message, 'user');
        
        userMessageInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simuler une réponse du staff
        setTimeout(() => {
            const staffResponse = document.createElement('div');
            staffResponse.className = 'message staff-message';
            staffResponse.textContent = 'Merci pour votre message. Un membre de notre équipe vous répondra bientôt.';
            chatMessages.appendChild(staffResponse);
            saveMessage(staffResponse.textContent, 'staff');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1500);
    }
}

function saveMessage(message, sender) {
    const chat = JSON.parse(localStorage.getItem('chat')) || [];
    chat.push({ message, sender, timestamp: new Date().toISOString() });
    localStorage.setItem('chat', JSON.stringify(chat));
}

function loadChatMessages() {
    const chat = JSON.parse(localStorage.getItem('chat')) || [];
    const chatMessages = document.getElementById('chat-messages');
    chatMessages.innerHTML = '';
    
    chat.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${msg.sender}-message`;
        messageElement.textContent = msg.message;
        chatMessages.appendChild(messageElement);
    });
    
    if (chatMessages.children.length > 0) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}