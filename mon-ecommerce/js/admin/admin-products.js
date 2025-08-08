// admin-products.js - Gestion complète des produits côté admin
document.addEventListener('DOMContentLoaded', function() {
    // Éléments du DOM
    const addProductBtn = document.getElementById('add-product-btn');
    const productModal = document.getElementById('product-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const productForm = document.getElementById('product-form');
    const productImageInput = document.getElementById('product-image');
    const productImagePreview = document.getElementById('product-image-preview');
    const additionalImagesInput = document.getElementById('additional-images-input');
    const additionalImagesContainer = document.getElementById('additional-images-container');
    const productsList = document.getElementById('products-list');
    const productSearch = document.getElementById('product-search');
    const searchBtn = document.getElementById('search-btn');

    // Variables d'état
    let currentProducts = [];
    let editedProductId = null;

    // Initialisation
    loadProducts();

    // Événements
    addProductBtn.addEventListener('click', openProductModal);
    
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeProductModal);
    });

    productImageInput.addEventListener('change', handleMainImageUpload);
    additionalImagesInput.addEventListener('change', handleAdditionalImagesUpload);
    productForm.addEventListener('submit', handleProductSubmit);
    searchBtn.addEventListener('click', handleSearch);
    productSearch.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') handleSearch();
    });

    // Fonctions

    // Charge les produits depuis le backend (simulé avec products.json)
    function loadProducts() {
        fetch('../data/products.json')
            .then(response => response.json())
            .then(products => {
                currentProducts = products;
                displayProducts(products);
            })
            .catch(error => {
                console.error('Erreur lors du chargement des produits:', error);
                alert('Erreur lors du chargement des produits');
            });
    }

    // Affiche les produits dans le tableau
    function displayProducts(products) {
        productsList.innerHTML = '';

        if (products.length === 0) {
            productsList.innerHTML = '<tr><td colspan="6" class="no-products">Aucun produit trouvé</td></tr>';
            return;
        }

        products.forEach(product => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><img src="../images/${product.image}" class="product-image-thumb" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td>${product.price.toFixed(2)} €</td>
                <td>${product.category}</td>
                <td>${product.stock || 'N/A'}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${product.id}">✏️</button>
                    <button class="action-btn delete-btn" data-id="${product.id}">🗑️</button>
                </td>
            `;
            productsList.appendChild(tr);
        });

        // Gestion des boutons d'édition
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                editProduct(productId);
            });
        });

        // Gestion des boutons de suppression
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                confirmDeleteProduct(productId);
            });
        });
    }

    // Ouvre le modal pour ajouter/modifier un produit
    function openProductModal(product = null) {
        const modalTitle = document.getElementById('modal-title');
        const productIdInput = document.getElementById('product-id');
        
        if (product) {
            // Mode édition
            modalTitle.textContent = 'Modifier le produit';
            editedProductId = product.id;
            
            // Remplir le formulaire
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-stock').value = product.stock || '';
            document.getElementById('product-description').value = product.description;
            productImagePreview.src = `../images/${product.image}`;
            
            // Images supplémentaires
            additionalImagesContainer.innerHTML = '';
            if (product.additionalImages) {
                product.additionalImages.forEach(img => {
                    addAdditionalImageToForm(`../images/${img}`);
                });
            }
        } else {
            // Mode création
            modalTitle.textContent = 'Ajouter un produit';
            editedProductId = null;
            productForm.reset();
            productImagePreview.src = '../images/placeholder.jpg';
            additionalImagesContainer.innerHTML = '';
        }
        
        productModal.classList.add('show');
    }

    // Ferme le modal
    function closeProductModal() {
        productModal.classList.remove('show');
        // Réinitialiser le formulaire
        setTimeout(() => {
            productForm.reset();
            additionalImagesContainer.innerHTML = '';
        }, 300);
    }

    // Gère l'upload de l'image principale
    function handleMainImageUpload(e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                productImagePreview.src = event.target.result;
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    }

    // Gère l'upload des images supplémentaires
    function handleAdditionalImagesUpload(e) {
        if (e.target.files) {
            Array.from(e.target.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = function(event) {
                    addAdditionalImageToForm(event.target.result);
                };
                reader.readAsDataURL(file);
            });
        }
    }

    // Ajoute une image supplémentaire au formulaire
    function addAdditionalImageToForm(imageSrc) {
        const div = document.createElement('div');
        div.className = 'additional-image';
        div.innerHTML = `
            <img src="${imageSrc}" alt="Image supplémentaire">
            <button type="button" class="remove-image">&times;</button>
        `;
        additionalImagesContainer.appendChild(div);
        
        // Gestion de la suppression d'image
        div.querySelector('.remove-image').addEventListener('click', function() {
            div.remove();
        });
    }

    // Gère la soumission du formulaire
    function handleProductSubmit(e) {
        e.preventDefault();
        
        // Récupérer les données du formulaire
        const productData = {
            id: editedProductId || Date.now(), // Nouvel ID ou ID existant
            name: document.getElementById('product-name').value,
            price: parseFloat(document.getElementById('product-price').value),
            category: document.getElementById('product-category').value,
            stock: parseInt(document.getElementById('product-stock').value) || 0,
            description: document.getElementById('product-description').value,
            image: 'product-' + Date.now() + '.jpg' // Générer un nom de fichier unique
        };

        // Dans une vraie application, vous enverriez les données au serveur ici
        console.log('Données du produit à sauvegarder:', productData);
        
        // Simuler un enregistrement réussi
        setTimeout(() => {
            alert(editedProductId ? 'Produit mis à jour avec succès!' : 'Produit ajouté avec succès!');
            closeProductModal();
            loadProducts(); // Recharger la liste
        }, 500);
    }

    // Charge un produit pour édition
    function editProduct(productId) {
        const product = currentProducts.find(p => p.id === productId);
        if (product) {
            openProductModal(product);
        } else {
            alert('Produit non trouvé');
        }
    }

    // Confirme la suppression d'un produit
    function confirmDeleteProduct(productId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.')) {
            deleteProduct(productId);
        }
    }

    // Supprime un produit
    function deleteProduct(productId) {
        // Dans une vraie application, vous feriez une requête DELETE à votre API
        console.log('Suppression du produit ID:', productId);
        
        // Simuler une suppression réussie
        setTimeout(() => {
            alert('Produit supprimé avec succès!');
            loadProducts(); // Recharger la liste
        }, 500);
    }

    // Gère la recherche de produits
    function handleSearch() {
        const searchTerm = productSearch.value.toLowerCase();
        
        if (searchTerm) {
            const filteredProducts = currentProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            displayProducts(filteredProducts);
        } else {
            displayProducts(currentProducts);
        }
    }
});