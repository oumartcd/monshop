document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        loadProductDetails(productId);
        loadSimilarProducts(productId);
    }
    
    updateCartCount();
    setupChat();
    
    // Gestion de l'ajout au panier
    document.getElementById('add-to-cart').addEventListener('click', addToCart);
});

function loadProductDetails(productId) {
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.id == productId);
            if (product) {
                displayProductDetails(product);
            } else {
                document.querySelector('main').innerHTML = '<h1>Produit non trouvé</h1>';
            }
        })
        .catch(error => console.error('Error loading product:', error));
}

function displayProductDetails(product) {
    document.getElementById('product-title').textContent = product.name;
    document.getElementById('product-price').textContent = `${product.price.toFixed(2)} €`;
    document.getElementById('product-description').textContent = product.description;
    
    const mainImage = document.getElementById('main-product-image');
    mainImage.src = `images/${product.image}`;
    mainImage.alt = product.name;
    
    const thumbnailsContainer = document.querySelector('.thumbnail-container');
    thumbnailsContainer.innerHTML = '';
    
    // Ajouter l'image principale comme première miniature
    addThumbnail(product.image, thumbnailsContainer);
    
    // Ajouter d'autres images si elles existent
    if (product.additionalImages) {
        product.additionalImages.forEach(img => {
            addThumbnail(img, thumbnailsContainer);
        });
    }
    
    // Mettre à jour le bouton "Ajouter au panier"
    document.getElementById('add-to-cart').setAttribute('data-id', product.id);
}

function addThumbnail(imageSrc, container) {
    const thumbnail = document.createElement('img');
    thumbnail.src = `images/${imageSrc}`;
    thumbnail.className = 'thumbnail';
    thumbnail.addEventListener('click', () => {
        document.getElementById('main-product-image').src = `images/${imageSrc}`;
    });
    container.appendChild(thumbnail);
}

function loadSimilarProducts(currentProductId) {
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            const currentProduct = products.find(p => p.id == currentProductId);
            if (!currentProduct) return;
            
            // Trouver des produits similaires par catégorie ou nom
            let similarProducts = products.filter(p => 
                p.id != currentProductId && 
                (p.category === currentProduct.category || 
                 p.name.toLowerCase().includes(currentProduct.name.split(' ')[0].toLowerCase()))
            );
            
            // Si pas assez de produits similaires, afficher d'autres produits aléatoires
            if (similarProducts.length < 3) {
                similarProducts = products
                    .filter(p => p.id != currentProductId)
                    .sort(() => 0.5 - Math.random())
                    .slice(0, 4);
            }
            
            displaySimilarProducts(similarProducts);
        })
        .catch(error => console.error('Error loading similar products:', error));
}

function displaySimilarProducts(products) {
    const container = document.getElementById('similar-products');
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

function addToCart() {
    const productId = document.getElementById('add-to-cart').getAttribute('data-id');
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.id == productId);
            if (product) {
                addProductToCart(product, quantity);
                updateCartCount();
                
                // Afficher un message de confirmation
                alert(`${product.name} a été ajouté à votre panier !`);
            }
        })
        .catch(error => console.error('Error adding to cart:', error));
}

function addProductToCart(product, quantity) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id == product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
}