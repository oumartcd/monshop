document.addEventListener('DOMContentLoaded', function() {
    // Vérifier la connexion (simplifié pour la démo)
    if (!localStorage.getItem('adminLoggedIn')) {
        window.location.href = '/admin/login.html'; // À créer si nécessaire
    }
    
    loadDashboardStats();
    loadRecentOrders();
    loadActiveChats();
    
    // Gestion de la déconnexion
    document.getElementById('logout-btn').addEventListener('click', function() {
        localStorage.removeItem('adminLoggedIn');
        window.location.href = '/admin/login.html';
    });
});

function loadDashboardStats() {
    // Simuler des données pour la démo
    document.getElementById('today-orders').textContent = '12';
    document.getElementById('total-products').textContent = '45';
    document.getElementById('unread-messages').textContent = '3';
}

function loadRecentOrders() {
    // Simuler des commandes récentes
    const orders = [
        { id: 1001, customer: "Jean Dupont", amount: 149.98, status: "Expédié", date: "2023-05-15" },
        { id: 1002, customer: "Marie Martin", amount: 89.99, status: "En traitement", date: "2023-05-14" },
        { id: 1003, customer: "Pierre Lambert", amount: 249.99, status: "Livré", date: "2023-05-13" },
        { id: 1004, customer: "Sophie Leroy", amount: 59.99, status: "Annulé", date: "2023-05-12" }
    ];
    
    const tableBody = document.getElementById('orders-table');
    tableBody.innerHTML = '';
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.amount.toFixed(2)} €</td>
            <td>${order.status}</td>
            <td>${order.date}</td>
        `;
        tableBody.appendChild(row);
    });
}

function loadActiveChats() {
    // Simuler des chats actifs
    const chats = [
        { customer: "Jean Dupont", lastMessage: "Quand sera livrée ma commande ?", time: "10:25" },
        { customer: "Marie Martin", lastMessage: "Problème avec mon produit", time: "09:42" },
        { customer: "Sophie Leroy", lastMessage: "Question sur une taille", time: "Hier" }
    ];
    
    const chatsList = document.getElementById('chats-list');
    chatsList.innerHTML = '';
    
    chats.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        chatItem.innerHTML = `
            <div class="chat-customer">${chat.customer}</div>
            <div class="chat-preview">${chat.lastMessage}</div>
            <div class="chat-time">${chat.time}</div>
        `;
        chatsList.appendChild(chatItem);
    });
}