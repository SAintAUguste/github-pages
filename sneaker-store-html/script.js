// Données des produits
const products = [
    {
        id: 1,
        name: "Nike Air Max Classic",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85",
        brand: "Nike",
        category: "Running",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Baskets classiques Nike Air Max avec technologie Air visible pour un confort optimal.",
        inStock: true
    },
    {
        id: 2,
        name: "Nike Air Jordan Retro",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1608666634759-4376010f863d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85",
        brand: "Nike",
        category: "Basketball",
        sizes: [40, 41, 42, 43, 44, 45, 46],
        description: "Baskets iconiques Air Jordan avec design rétro et performance moderne.",
        inStock: true
    },
    {
        id: 3,
        name: "Adidas Ultraboost",
        price: 179.99,
        image: "https://images.unsplash.com/photo-1618990724322-cc54cd3358e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85",
        brand: "Adidas",
        category: "Running",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Technologie Boost pour un retour d'énergie exceptionnel à chaque pas.",
        inStock: true
    },
    {
        id: 4,
        name: "Puma RS-X",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1681148941172-3eb9562161a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85",
        brand: "Puma",
        category: "Lifestyle",
        sizes: [40, 41, 42, 43, 44, 45],
        description: "Design rétro futuriste avec amorti exceptionnel pour le quotidien.",
        inStock: true
    },
    {
        id: 5,
        name: "New Balance Fresh Foam",
        price: 134.99,
        image: "https://images.pexels.com/photos/33266196/pexels-photo-33266196.jpeg",
        brand: "New Balance",
        category: "Running",
        sizes: [39, 40, 41, 42, 43, 44, 45, 46],
        description: "Mousse Fresh Foam pour un confort longue durée et une course fluide.",
        inStock: true
    },
    {
        id: 6,
        name: "Converse Chuck Taylor",
        price: 89.99,
        image: "https://images.pexels.com/photos/33299112/pexels-photo-33299112.jpeg",
        brand: "Converse",
        category: "Lifestyle",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Classique intemporel avec toile résistante et style authentique.",
        inStock: true
    },
    {
        id: 7,
        name: "Air Jordan 5 Retro",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1489647767089-3944a3baa54e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MHx8fHwxNzU0MzIxMTI5fDA&ixlib=rb-4.1.0&q=85",
        brand: "Nike",
        category: "Basketball",
        sizes: [40, 41, 42, 43, 44, 45, 46],
        description: "Modèle emblématique Michael Jordan avec technologie de pointe.",
        inStock: true
    },
    {
        id: 8,
        name: "Nike Basketball Pro",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1595909336425-5bf541155dec?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MHx8fHwxNzU0MzIxMTI5fDA&ixlib=rb-4.1.0&q=85",
        brand: "Nike",
        category: "Basketball",
        sizes: [40, 41, 42, 43, 44, 45, 46],
        description: "Performance professionnelle avec maintien et amortissement supérieurs.",
        inStock: true
    },
    {
        id: 9,
        name: "Reebok Classic",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MHx8fHwxNzU0MzIxMTI5fDA&ixlib=rb-4.1.0&q=85",
        brand: "Reebok",
        category: "Lifestyle",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Style classique et intemporel pour toutes les occasions.",
        inStock: true
    },
    {
        id: 10,
        name: "Vans Old Skool",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MHx8fHwxNzU0MzIxMTI5fDA&ixlib=rb-4.1.0&q=85",
        brand: "Vans",
        category: "Lifestyle",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Baskets skate iconiques avec semelle en caoutchouc résistante.",
        inStock: true
    }
];

// Variables globales
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];
let currentFilters = {
    search: '',
    brand: 'all',
    category: 'all',
    sort: 'name'
};
let viewMode = 'grid';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    populateFilterOptions();
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

function setupEventListeners() {
    // Recherche
    const searchInput = document.getElementById('searchInput');
    const searchInputMobile = document.getElementById('searchInputMobile');
    
    searchInput?.addEventListener('input', handleSearch);
    searchInputMobile?.addEventListener('input', handleSearch);
    
    // Navigation smooth
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// =======================
// FONCTIONS NAVIGATION
// =======================

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('menuIcon');
    
    mobileNav.classList.toggle('active');
    
    if (mobileNav.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// =======================
// FONCTIONS RECHERCHE ET FILTRES
// =======================

function handleSearch(e) {
    currentFilters.search = e.target.value.toLowerCase();
    applyFilters();
}

function populateFilterOptions() {
    const brands = [...new Set(products.map(p => p.brand))];
    const categories = [...new Set(products.map(p => p.category))];
    
    const brandFilter = document.getElementById('brandFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function toggleFilters() {
    const detailedFilters = document.getElementById('detailedFilters');
    detailedFilters.classList.toggle('active');
}

function applyFilters() {
    let filtered = [...products];
    
    // Filtre de recherche
    if (currentFilters.search) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(currentFilters.search) ||
            product.brand.toLowerCase().includes(currentFilters.search) ||
            product.description.toLowerCase().includes(currentFilters.search)
        );
    }
    
    // Filtre par marque
    if (currentFilters.brand !== 'all') {
        filtered = filtered.filter(product => product.brand === currentFilters.brand);
    }
    
    // Filtre par catégorie
    if (currentFilters.category !== 'all') {
        filtered = filtered.filter(product => product.category === currentFilters.category);
    }
    
    // Tri
    filtered.sort((a, b) => {
        switch (currentFilters.sort) {
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'brand':
                return a.brand.localeCompare(b.brand);
            case 'name':
            default:
                return a.name.localeCompare(b.name);
        }
    });
    
    filteredProducts = filtered;
    renderProducts();
    updateFilterUI();
}

function updateFilterUI() {
    const resultsCount = document.getElementById('resultsCount');
    const filterCount = document.getElementById('filterCount');
    const resetBtn = document.getElementById('resetBtn');
    const noResults = document.getElementById('noResults');
    const productsGrid = document.getElementById('productsGrid');
    
    resultsCount.textContent = `${filteredProducts.length} produit${filteredProducts.length !== 1 ? 's' : ''}`;
    
    const activeFilters = (currentFilters.brand !== 'all' ? 1 : 0) + 
                         (currentFilters.category !== 'all' ? 1 : 0);
    
    if (activeFilters > 0) {
        filterCount.textContent = activeFilters;
        filterCount.style.display = 'inline';
        resetBtn.style.display = 'inline-block';
    } else {
        filterCount.style.display = 'none';
        resetBtn.style.display = 'none';
    }
    
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        productsGrid.style.display = 'grid';
        noResults.style.display = 'none';
    }
}

function resetFilters() {
    currentFilters = {
        search: '',
        brand: 'all',
        category: 'all',
        sort: 'name'
    };
    
    document.getElementById('searchInput').value = '';
    document.getElementById('searchInputMobile').value = '';
    document.getElementById('brandFilter').value = 'all';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sortSelect').value = 'name';
    
    applyFilters();
}

function sortProducts() {
    const sortSelect = document.getElementById('sortSelect');
    currentFilters.sort = sortSelect.value;
    applyFilters();
}

function setViewMode(mode) {
    viewMode = mode;
    
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    const productsGrid = document.getElementById('productsGrid');
    
    if (mode === 'grid') {
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
        productsGrid.classList.remove('list-view');
    } else {
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
        productsGrid.classList.add('list-view');
    }
    
    renderProducts();
}

// =======================
// FONCTIONS PRODUITS
// =======================

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card animate-fade-in-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="overlay-btn" onclick="openProductModal(${product.id})" title="Voir détails">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="overlay-btn" onclick="toggleWishlist(${product.id})" title="Ajouter aux favoris">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                ${product.inStock ? '<div class="stock-badge">En Stock</div>' : ''}
            </div>
            
            <div class="product-content">
                <div class="product-meta">
                    <span class="product-brand">${product.brand}</span>
                    <span class="product-category">${product.category}</span>
                </div>
                
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-price">${product.price.toFixed(2)} €</div>
                
                <div class="size-selector">
                    <label for="size-${product.id}">Taille (EU)</label>
                    <select id="size-${product.id}" class="size-select">
                        <option value="">Choisir une taille</option>
                        ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                    </select>
                </div>
                
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Ajouter au Panier
                </button>
            </div>
        </div>
    `;
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.inStock ? '<div class="stock-badge">En Stock</div>' : ''}
            </div>
            
            <div class="modal-details">
                <div class="modal-header">
                    <div class="modal-meta">
                        <span class="modal-brand">${product.brand}</span>
                        <span class="modal-category">${product.category}</span>
                    </div>
                    <h2 class="modal-title">${product.name}</h2>
                </div>
                
                <div class="modal-price-section">
                    <div class="modal-price">${product.price.toFixed(2)} €</div>
                    <div class="modal-rating">
                        <div class="stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <span>(4.8/5 - 124 avis)</span>
                    </div>
                </div>
                
                <div class="modal-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                
                <div class="modal-options">
                    <div class="option-group">
                        <label>Taille (EU) *</label>
                        <select id="modal-size-${product.id}" class="size-select">
                            <option value="">Choisir une taille</option>
                            ${product.sizes.map(size => `<option value="${size}">EU ${size}</option>`).join('')}
                        </select>
                    </div>
                    
                    <div class="option-group">
                        <label>Quantité</label>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateModalQuantity(${product.id}, -1)">-</button>
                            <span class="quantity-display" id="modal-quantity-${product.id}">1</span>
                            <button class="quantity-btn" onclick="updateModalQuantity(${product.id}, 1)">+</button>
                        </div>
                    </div>
                </div>
                
                <button class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;" onclick="addToCartFromModal(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Ajouter au Panier - ${product.price.toFixed(2)} €
                </button>
                
                <div class="modal-features">
                    <div class="feature-list">
                        <div class="feature-item">
                            <i class="fas fa-truck text-success"></i>
                            <span>Livraison gratuite dès 100€</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-undo text-success"></i>
                            <span>Retour gratuit sous 30 jours</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-shield-alt text-success"></i>
                            <span>Produit authentique garanti</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

function updateModalQuantity(productId, change) {
    const quantityDisplay = document.getElementById(`modal-quantity-${productId}`);
    let currentQuantity = parseInt(quantityDisplay.textContent);
    let newQuantity = Math.max(1, currentQuantity + change);
    quantityDisplay.textContent = newQuantity;
    
    // Mettre à jour le prix dans le bouton
    const product = products.find(p => p.id === productId);
    const btn = document.querySelector('.modal-details .btn-primary');
    btn.innerHTML = `
        <i class="fas fa-shopping-cart"></i>
        Ajouter au Panier - ${(product.price * newQuantity).toFixed(2)} €
    `;
}

function toggleWishlist(productId) {
    // Fonctionnalité future pour les favoris
    console.log('Wishlist toggle for product:', productId);
}

// =======================
// FONCTIONS PANIER
// =======================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const sizeSelect = document.getElementById(`size-${productId}`);
    
    if (!sizeSelect.value) {
        alert('Veuillez sélectionner une taille');
        return;
    }
    
    const cartItem = {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        size: sizeSelect.value,
        quantity: 1
    };
    
    // Vérifier si le produit existe déjà avec la même taille
    const existingItemIndex = cart.findIndex(
        item => item.productId === productId && item.size === sizeSelect.value
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push(cartItem);
    }
    
    saveCart();
    updateCartUI();
    
    // Animation de feedback
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Ajouté !';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 1500);
}

function addToCartFromModal(productId) {
    const product = products.find(p => p.id === productId);
    const sizeSelect = document.getElementById(`modal-size-${productId}`);
    const quantityDisplay = document.getElementById(`modal-quantity-${productId}`);
    
    if (!sizeSelect.value) {
        alert('Veuillez sélectionner une taille');
        return;
    }
    
    const quantity = parseInt(quantityDisplay.textContent);
    
    const cartItem = {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        size: sizeSelect.value,
        quantity: quantity
    };
    
    // Vérifier si le produit existe déjà avec la même taille
    const existingItemIndex = cart.findIndex(
        item => item.productId === productId && item.size === sizeSelect.value
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push(cartItem);
    }
    
    saveCart();
    updateCartUI();
    closeProductModal();
    
    alert(`${product.name} ajouté au panier !`);
}

function toggleCart() {
    const cartOverlay = document.getElementById('cartOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    
    cartOverlay.classList.toggle('active');
    cartSidebar.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        renderCartItems();
    }
}

function renderCartItems() {
    const cartEmpty = document.getElementById('cartEmpty');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.style.display = 'none';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'flex';
    
    const cartList = document.getElementById('cartList');
    cartList.innerHTML = cart.map(item => createCartItem(item)).join('');
    
    updateCartSummary();
}

function createCartItem(item) {
    return `
        <div class="cart-item" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}">
            
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-meta">${item.brand} • Taille EU ${item.size}</p>
                
                <div class="cart-item-controls">
                    <span class="cart-item-price">${item.price.toFixed(2)}€</span>
                    
                    <div class="item-quantity-controls">
                        <button class="quantity-btn-small" onclick="updateCartItemQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display-small">${item.quantity}</span>
                        <button class="quantity-btn-small" onclick="updateCartItemQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function updateCartItemQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;
    
    cart[itemIndex].quantity = Math.max(1, cart[itemIndex].quantity + change);
    
    saveCart();
    updateCartUI();
    renderCartItems();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
        cart = [];
        saveCart();
        updateCartUI();
        renderCartItems();
    }
}

function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartCount = document.getElementById('cartCount');
    const itemsCount = document.getElementById('itemsCount');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    
    if (cartCount) cartCount.textContent = totalItems;
    if (itemsCount) itemsCount.textContent = `${totalItems} article${totalItems !== 1 ? 's' : ''}`;
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const freeShippingThreshold = 100;
    const shippingCost = subtotal >= freeShippingThreshold ? 0 : 9.90;
    const total = subtotal + shippingCost;
    
    document.getElementById('subtotal').textContent = `${subtotal.toFixed(2)}€`;
    
    const shippingElement = document.getElementById('shipping');
    if (shippingCost === 0) {
        shippingElement.textContent = 'Gratuite';
        shippingElement.className = 'shipping-cost free';
    } else {
        shippingElement.textContent = `${shippingCost.toFixed(2)}€`;
        shippingElement.className = 'shipping-cost';
    }
    
    document.getElementById('total').textContent = `${total.toFixed(2)}€`;
    
    const freeShippingNotice = document.getElementById('freeShippingNotice');
    if (subtotal < freeShippingThreshold) {
        const remaining = freeShippingThreshold - subtotal;
        document.getElementById('freeShippingAmount').textContent = `${remaining.toFixed(2)}€`;
        freeShippingNotice.style.display = 'block';
    } else {
        freeShippingNotice.style.display = 'none';
    }
}

function orderViaWhatsApp() {
    if (cart.length === 0) {
        alert('Votre panier est vide');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = subtotal >= 100 ? 0 : 9.90;
    const total = subtotal + shippingCost;
    
    let message = "🛍️ *Nouvelle Commande SneakerStore*\n\n";
    message += "*Détails de la commande:*\n";
    
    cart.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   - Marque: ${item.brand}\n`;
        message += `   - Taille: EU ${item.size}\n`;
        message += `   - Quantité: ${item.quantity}\n`;
        message += `   - Prix: ${item.price.toFixed(2)}€\n\n`;
    });
    
    message += `💰 *Total: ${total.toFixed(2)}€*\n`;
    if (shippingCost > 0) {
        message += `📦 *Livraison: ${shippingCost.toFixed(2)}€*\n`;
    } else {
        message += `📦 *Livraison: Gratuite*\n`;
    }
    message += "\nMerci de confirmer cette commande et me donner les détails de livraison.";
    
    // IMPORTANT: Remplacez ce numéro par votre numéro WhatsApp
    const phoneNumber = "33123456789"; // Format international sans le +
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Event listeners pour fermer les modals en cliquant à l'extérieur
document.addEventListener('click', function(e) {
    // Fermer la modal produit
    const modal = document.getElementById('productModal');
    if (e.target === modal) {
        closeProductModal();
    }
});

// Gestion du filtrage au changement des selects
document.addEventListener('change', function(e) {
    if (e.target.id === 'brandFilter') {
        currentFilters.brand = e.target.value;
        applyFilters();
    }
    
    if (e.target.id === 'categoryFilter') {
        currentFilters.category = e.target.value;
        applyFilters();
    }
});

// Animation au scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.animate-fade-in-up');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});