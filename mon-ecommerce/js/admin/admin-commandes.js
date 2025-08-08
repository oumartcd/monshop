document.addEventListener('DOMContentLoaded', function() {
    // Gestion des commandes
    const viewOrderBtns = document.querySelectorAll('.view-btn');
    
    viewOrderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const orderId = this.getAttribute('data-id');
            document.getElementById('order-detail-modal').classList.add('show');
            // Ici, vous chargeriez les détails de la commande via AJAX
        });
    });
    
    // Gestion des filtres
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // Ici, vous filtreriez les commandes
        });
    });
    
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('order-detail-modal').classList.remove('show');
    });
});