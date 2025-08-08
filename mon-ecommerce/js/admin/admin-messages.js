document.addEventListener('DOMContentLoaded', function() {
    // Gestion des conversations
    const conversations = document.querySelectorAll('.conversation');
    
    conversations.forEach(conv => {
        conv.addEventListener('click', function() {
            conversations.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            // Ici, vous chargeriez les messages de la conversation
        });
    });
    
    // Envoi de message
    document.querySelector('.message-input button').addEventListener('click', function() {
        const message = document.querySelector('.message-input textarea').value;
        if (message.trim()) {
            // Ici, vous enverriez le message au serveur
            console.log('Message envoyé:', message);
            document.querySelector('.message-input textarea').value = '';
        }
    });
});