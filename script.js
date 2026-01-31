// Enhanced Product Data
const products = [
{
    id: 1,
    name: "Premium Oxford Shirt",
    category: "shirt",
    regularPrice: 89.99,
    discountPrice: 69.99,
    discountPercent: 22,
    stock: 15,
    sold: 42,
    colors: ["Navy Blue", "Classic White", "Charcoal Gray"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Crafted from premium 100% Egyptian cotton, this Oxford shirt features a refined button-down collar and single-needle stitching throughout for exceptional durability. Perfect for both professional settings and smart-casual occasions.",
    featured: true,
    trending: true,
    newArrival: true,
    tags: ["Premium", "Best Seller", "New"]
},
{
    id: 2,
    name: "Slim Fit Denim Jeans",
    category: "pant",
    regularPrice: 129.99,
    discountPrice: 99.99,
    discountPercent: 23,
    stock: 8,
    sold: 38,
    colors: ["Dark Indigo", "Black Wash"],
    sizes: ["M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Premium Japanese selvedge denim with a modern slim fit. Features authentic copper rivets, reinforced stitching, and a comfortable mid-rise waist. These jeans develop a unique patina with wear.",
    featured: true,
    trending: false,
    newArrival: false,
    tags: ["Denim", "Slim Fit"]
},
{
    id: 3,
    name: "Italian Wool Blazer",
    category: "jacket",
    regularPrice: 299.99,
    discountPrice: 249.99,
    discountPercent: 17,
    stock: 12,
    sold: 25,
    colors: ["Navy", "Charcoal", "Camel"],
    sizes: ["M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted from premium Italian wool, this blazer features a refined silhouette with notch lapels, functional button cuffs, and an interior ticket pocket. Perfect for formal occasions and business settings.",
    featured: true,
    trending: true,
    newArrival: true,
    tags: ["Luxury", "Italian", "New"]
},
{
    id: 4,
    name: "Premium Cotton Polo",
    category: "t-shirt",
    regularPrice: 49.99,
    discountPrice: 39.99,
    discountPercent: 20,
    stock: 20,
    sold: 56,
    colors: ["Black", "White", "Navy", "Burgundy"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Made from premium pima cotton, this polo features a refined collar, three-button placket, and a modern fit. The breathable fabric ensures comfort while maintaining a polished appearance.",
    featured: true,
    trending: false,
    newArrival: false,
    tags: ["Cotton", "Casual"]
},
{
    id: 5,
    name: "Tailored Dress Pants",
    category: "pant",
    regularPrice: 119.99,
    discountPrice: 89.99,
    discountPercent: 25,
    stock: 5,
    sold: 34,
    colors: ["Charcoal", "Navy"],
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Crafted from a premium wool-blend fabric, these dress pants feature a tailored fit, flat front design, and functional belt loops. Perfect for formal occasions and professional settings.",
    featured: false,
    trending: true,
    newArrival: true,
    tags: ["Tailored", "Premium", "New"]
},
{
    id: 6,
    name: "Cashmere Sweater",
    category: "jacket",
    regularPrice: 199.99,
    discountPrice: 149.99,
    discountPercent: 25,
    stock: 0,
    sold: 48,
    colors: ["Camel", "Navy", "Charcoal"],
    sizes: ["M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Luxurious 100% cashmere sweater featuring a crew neckline and ribbed cuffs. Exceptionally soft and warm, perfect for layering during colder months.",
    featured: false,
    trending: true,
    newArrival: false,
    tags: ["Luxury", "Cashmere", "Sold Out"]
},
{
    id: 7,
    name: "Performance T-Shirt",
    category: "t-shirt",
    regularPrice: 39.99,
    discountPrice: 29.99,
    discountPercent: 25,
    stock: 10,
    sold: 18,
    colors: ["Black", "White", "Gray"],
    sizes: ["L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Moisture-wicking performance fabric with anti-odor technology. Features a modern fit and seamless construction for maximum comfort during active wear.",
    featured: false,
    trending: false,
    newArrival: true,
    tags: ["Performance", "Active", "New"]
},
{
    id: 8,
    name: "Leather Dress Belt",
    category: "accessories",
    regularPrice: 79.99,
    discountPrice: 59.99,
    discountPercent: 25,
    stock: 25,
    sold: 72,
    colors: ["Black", "Brown", "Tan"],
    sizes: ["S (30-32)", "M (34-36)", "L (38-40)"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted from full-grain Italian leather with a polished brass buckle. Features precise stitching and a luxurious finish that improves with age.",
    featured: false,
    trending: true,
    newArrival: false,
    tags: ["Leather", "Accessory"]
}
];

// App State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentFilters = {
category: 'all',
sortBy: 'newest',
priceRange: 500,
search: ''
};
let appliedPromo = null;
let visibleProducts = 8;

// DOM Elements
const productGrid = document.getElementById('product-grid');
const trendingGrid = document.getElementById('trending-grid');
const newArrivalsSlider = document.getElementById('new-arrivals-slider');
const cartCount = document.getElementById('cart-count');
const wishlistCount = document.getElementById('wishlist-count');
const cartItemsCount = document.getElementById('cart-items-count');
const cartItems = document.getElementById('cart-items');
const cartSummary = document.getElementById('cart-summary');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartDiscount = document.getElementById('cart-discount');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');
const themeToggle = null;//document.getElementById('theme-toggle');
const themeIcon = null;//themeToggle.querySelector('i');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const checkoutBtn = document.getElementById('checkout-btn');
const viewCart = document.getElementById('view-cart');
const shopNowEmpty = document.getElementById('shop-now-empty');
const promoCode = document.getElementById('promo-code');
const applyPromo = document.getElementById('apply-promo');
const promoMessage = document.getElementById('promo-message');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const loadMoreBtn = document.getElementById('load-more');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const notificationContainer = document.getElementById('notification-container');

// Promo Codes
const promoCodes = {
'RAY20': 20,
'LUXURY15': 15,
'FIRST10': 10
};

// Initialize the app
function initApp() {
createParticles();
renderProducts();
updateCartCount();
updateWishlistCount();
setupEventListeners();
startCountdownTimer();
setupNavbarScroll();

// Check for theme preference
if (localStorage.getItem('theme') === 'light' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches)) {
    enableLightMode();
}
}

// Create floating particles
function createParticles() {
const container = document.getElementById('particles-container');
const particleCount = 30;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random size and position
    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Random animation delay and duration
    const delay = Math.random() * 15;
    const duration = 15 + Math.random() * 15;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    
    container.appendChild(particle);
}
}

// Render products based on current filters
function renderProducts() {
// Filter products
let filteredProducts = products.filter(product => {
    // Category filter
    if (currentFilters.category !== 'all' && product.category !== currentFilters.category) {
        return false;
    }
    
    // Price range filter
    if (product.discountPrice > currentFilters.priceRange) {
        return false;
    }
    
    // Search filter
    if (currentFilters.search && !product.name.toLowerCase().includes(currentFilters.search.toLowerCase())) {
        return false;
    }
    
    return true;
});

// Sort products
filteredProducts.sort((a, b) => {
    switch (currentFilters.sortBy) {
        case 'price-low':
            return a.discountPrice - b.discountPrice;
        case 'price-high':
            return b.discountPrice - a.discountPrice;
        case 'discount':
            return b.discountPercent - a.discountPercent;
        case 'newest':
        default:
            return b.id - a.id;
    }
});

// Clear product grids
productGrid.innerHTML = '';
trendingGrid.innerHTML = '';
newArrivalsSlider.innerHTML = '';

// Limit visible products
const visibleFilteredProducts = filteredProducts.slice(0, visibleProducts);

// Render filtered products
visibleFilteredProducts.forEach((product, index) => {
    if (product.featured) {
        const card = createProductCard(product);
        card.style.animationDelay = `${index * 0.1}s`;
        productGrid.appendChild(card);
    }
    if (product.trending) {
        trendingGrid.appendChild(createProductCard(product));
    }
    if (product.newArrival) {
        newArrivalsSlider.appendChild(createNewArrivalCard(product));
    }
});

// Show/hide load more button
if (visibleProducts >= filteredProducts.length) {
    loadMoreBtn.style.display = 'none';
} else {
    loadMoreBtn.style.display = 'inline-flex';
}
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card slide-in';

    const isInWishlist = wishlist.includes(product.id);
    const isOutOfStock = product.stock === 0;

    // Stock status
    let stockStatus, stockClass, stockBarWidth;
    if (isOutOfStock) {
        stockStatus = 'Out of Stock';
        stockClass = 'text-red-400';
        stockBarWidth = '0%';
    } else if (product.stock <= 5) {
        stockStatus = `Low Stock (${product.stock} left)`;
        stockClass = 'text-yellow-400';
        stockBarWidth = `${(product.stock / 20) * 100}%`;
    } else {
        stockStatus = 'In Stock';
        stockClass = 'text-green-400';
        stockBarWidth = '100%';
    }

    card.innerHTML = `
        <div class="relative h-60 overflow-hidden">
            ${product.discountPercent > 0 ? `<div class="discount-badge">${product.discountPercent}% OFF</div>` : ''}
            ${isOutOfStock ? `
                <div class="out-of-stock-overlay">
                    <div class="text-center">
                        <div class="text-lg font-bold mb-2">Out of Stock</div>
                        <p class="text-gray-400">Notify me when available</p>
                    </div>
                </div>
            ` : ''}
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
            <button class="absolute top-4 right-4 w-10 h-10 rounded-full glass-card flex items-center justify-center wishlist-toggle ${isInWishlist ? 'text-red-400' : 'text-gray-400'}" data-id="${product.id}">
                <i class="fas fa-heart ${isInWishlist ? 'fas' : 'far'}"></i>
            </button>
        </div>
        <div class="p-4">
            <div class="flex justify-between items-start mb-2">
                <h3 class="font-bold text-xl">${product.name}</h3>
                <div class="flex flex-col items-end">
                    <span class="text-xl font-bold gradient-text">৳${product.discountPrice.toFixed(2)}</span>
                    ${product.discountPercent > 0 ? `<span class="text-gray-400 line-through text-sm">৳${product.regularPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
            <p class="text-gray-400 text-sm mb-4">${product.description.substring(0, 80)}...</p>
            
            <div class="mb-2">
                <div class="flex justify-between text-sm mb-1">
                    <span class="${stockClass}">${stockStatus}</span>
                    <span class="text-gray-400">${product.sold} sold</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stockBarWidth}"></div>
                </div>
            </div>
            
            <div class="flex flex-wrap gap-2 mb-2">
                ${product.tags.map(tag => `<span class="px-3 py-1 rounded-full text-xs glass-card">${tag}</span>`).join('')}
            </div>
            
            <div class="flex space-x-3">
                <button class="view-detail-btn flex-grow py-3 rounded-xl glass-card hover:bg-white/10 transition" data-id="${product.id}">
                    Quick View
                </button>
                <button class="add-to-cart-btn py-3 px-4 rounded-xl bg-blue-500 hover:bg-blue-600 transition ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                    <i class="fas fa-shopping-bag"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

// Create new arrival card
function createNewArrivalCard(product) {
const card = document.createElement('div');
card.className = 'min-w-[300px] product-card';

const isOutOfStock = product.stock === 0;

card.innerHTML = `
    <div class="relative h-40 overflow-hidden">
        <div class="absolute top-2 left-2 z-10">
            <span class="px-2 py-1 rounded-full text-xs bg-purple-500 text-white font-bold">NEW</span>
        </div>
        ${isOutOfStock ? `
            <div class="out-of-stock-overlay">
                <div class="text-center">
                    <div class="text-lg font-bold mb-1">Out of Stock</div>
                </div>
            </div>
        ` : ''}
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
    </div>
    <div class="p-4">
        <h3 class="font-bold text-lg mb-1">${product.name}</h3>
        <div class="flex justify-between items-center">
            <span class="text-lg font-bold gradient-text">৳${product.discountPrice.toFixed(2)}</span>
            <button class="add-to-cart-btn px-2 py-1 rounded-full glass-card hover:bg-white/10 transition" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                <i class="fas fa-plus"></i>
            </button>
        </div>
    </div>
`;

return card;
}

// Update cart count display
function updateCartCount() {
const count = cart.reduce((total, item) => total + item.quantity, 0);
cartCount.textContent = count;
cartItemsCount.textContent = `(${count} items)`;

// Save to localStorage
localStorage.setItem('cart', JSON.stringify(cart));

// Update cart preview
updateCartPreview();
}

// Update wishlist count display
function updateWishlistCount() {
wishlistCount.textContent = wishlist.length;
localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Update cart preview
function updateCartPreview() {
cartItems.innerHTML = '';

if (cart.length === 0) {
    emptyCartMessage.classList.remove('hidden');
    cartSummary.classList.add('hidden');
    return;
}

emptyCartMessage.classList.add('hidden');
cartSummary.classList.remove('hidden');

let subtotal = 0;

cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    
    const itemTotal = product.discountPrice * item.quantity;
    subtotal += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.className = 'flex items-center mb-4 pb-4 border-b border-slate-800';
    cartItem.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded-xl">
        <div class="ml-4 flex-grow">
            <h4 class="font-bold mb-1">${product.name}</h4>
            <p class="text-sm text-gray-400 mb-2">${item.color || product.colors[0]}, ${item.size || 'M'}</p>
            <div class="flex justify-between items-center">
                <div class="flex items-center">
                    <button class="decrease-qty w-8 h-8 flex items-center justify-center rounded-l-lg glass-card hover:bg-white/10" data-id="${item.id}">-</button>
                    <span class="w-12 h-8 flex items-center justify-center border-y border-slate-800">${item.quantity}</span>
                    <button class="increase-qty w-8 h-8 flex items-center justify-center rounded-r-lg glass-card hover:bg-white/10" data-id="${item.id}">+</button>
                </div>
                <div class="flex items-center">
                    <span class="font-bold mr-3">৳${(product.discountPrice * item.quantity).toFixed(2)}</span>
                    <button class="remove-item text-red-400 hover:text-red-300" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    cartItems.appendChild(cartItem);
});

// Calculate discount
let discount = 0;
if (appliedPromo) {
    discount = subtotal * (appliedPromo / 100);
}

// Calculate shipping (free if over ৳100)
const shipping = subtotal >= 100 ? 0 : 9.99;

const total = subtotal - discount + shipping;

// Update summary
cartSubtotal.textContent = `৳${subtotal.toFixed(2)}`;
cartDiscount.textContent = `-৳${discount.toFixed(2)}`;
cartShipping.textContent = shipping === 0 ? 'FREE' : `৳${shipping.toFixed(2)}`;
cartTotal.textContent = `৳${total.toFixed(2)}`;
}

// Setup event listeners
function setupEventListeners() {
// Theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Cart toggle
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Shop now from empty cart
shopNowEmpty.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

// Mobile menu toggle
mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Load more products
loadMoreBtn.addEventListener('click', () => {
    visibleProducts += 4;
    renderProducts();
    showNotification('More products loaded!', 'success');
});

// Filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentFilters.category = button.getAttribute('data-category');
        renderProducts();
    });
});

// Search input
searchInput.addEventListener('input', (e) => {
    currentFilters.search = e.target.value;
    renderProducts();
});

// Apply promo code
applyPromo.addEventListener('click', applyPromoCode);
promoCode.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') applyPromoCode();
});

// View cart button
viewCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    openCheckoutModal();
});

// Checkout button
checkoutBtn.addEventListener('click', openCheckoutModal);

// Modal close buttons
document.querySelectorAll('.modal-close, .modal-trigger').forEach(button => {
    button.addEventListener('click', (e) => {
        if (button.classList.contains('modal-trigger')) {
            const modalId = button.getAttribute('data-modal');
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            document.querySelectorAll('.modal-overlay').forEach(modal => {
                modal.classList.remove('active');
            });
            document.body.style.overflow = 'auto';
        }
    });
});

// Close modals when clicking outside
document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-overlay')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});
}

// Event delegation for dynamic elements
document.addEventListener('click', (e) => {
// Add to cart buttons
if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
    const button = e.target.classList.contains('add-to-cart-btn') ? e.target : e.target.closest('.add-to-cart-btn');
    const productId = parseInt(button.getAttribute('data-id'));
    addToCart(productId);
}

// View detail buttons
else if (e.target.classList.contains('view-detail-btn') || e.target.closest('.view-detail-btn')) {
    const button = e.target.classList.contains('view-detail-btn') ? e.target : e.target.closest('.view-detail-btn');
    const productId = parseInt(button.getAttribute('data-id'));
    showProductDetail(productId);
}

// Wishlist toggle buttons
else if (e.target.classList.contains('wishlist-toggle') || e.target.closest('.wishlist-toggle')) {
    const button = e.target.classList.contains('wishlist-toggle') ? e.target : e.target.closest('.wishlist-toggle');
    const productId = parseInt(button.getAttribute('data-id'));
    toggleWishlist(productId);
}

// Cart item controls
else if (e.target.classList.contains('increase-qty') || e.target.closest('.increase-qty')) {
    const button = e.target.classList.contains('increase-qty') ? e.target : e.target.closest('.increase-qty');
    const id = parseInt(button.getAttribute('data-id'));
    updateCartItemQuantity(id, 1);
}

else if (e.target.classList.contains('decrease-qty') || e.target.closest('.decrease-qty')) {
    const button = e.target.classList.contains('decrease-qty') ? e.target : e.target.closest('.decrease-qty');
    const id = parseInt(button.getAttribute('data-id'));
    updateCartItemQuantity(id, -1);
}

else if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
    const button = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
    const id = parseInt(button.getAttribute('data-id'));
    removeCartItem(id);
}
});

// Toggle theme
function toggleTheme() {
if (document.body.classList.contains('light-mode')) {
    enableDarkMode();
} else {
    enableLightMode();
}
}

// Enable light mode
function enableLightMode() {
document.body.classList.add('light-mode');
themeIcon.classList.remove('fa-sun');
themeIcon.classList.add('fa-moon');
localStorage.setItem('theme', 'light');
}

// Enable dark mode
function enableDarkMode() {
document.body.classList.remove('light-mode');
themeIcon.classList.remove('fa-moon');
themeIcon.classList.add('fa-sun');
localStorage.setItem('theme', 'dark');
}

// Add product to cart
function addToCart(productId) {
const product = products.find(p => p.id === productId);
if (!product || product.stock === 0) return;

// Check if item already in cart
const existingItemIndex = cart.findIndex(item => item.id === productId);

if (existingItemIndex !== -1) {
    // Update quantity if item exists
    cart[existingItemIndex].quantity += 1;
} else {
    // Add new item to cart
    cart.push({
        id: productId,
        quantity: 1,
        color: product.colors[0],
        size: product.sizes[0]
    });
}

updateCartCount();
showNotification(`${product.name} added to cart!`, 'success');

// Open cart sidebar if on mobile
if (window.innerWidth < 768) {
    cartSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
}
}

// Update cart item quantity
function updateCartItemQuantity(id, change) {
const itemIndex = cart.findIndex(item => item.id === id);

if (itemIndex === -1) return;

cart[itemIndex].quantity += change;

// Remove item if quantity is 0 or less
if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
}

updateCartCount();
}

// Remove cart item
function removeCartItem(id) {
cart = cart.filter(item => item.id !== id);
updateCartCount();
showNotification('Item removed from cart', 'info');
}

// Toggle wishlist
function toggleWishlist(productId) {
const index = wishlist.indexOf(productId);
const product = products.find(p => p.id === productId);

if (index === -1) {
    // Add to wishlist
    wishlist.push(productId);
    showNotification(`${product.name} added to wishlist!`, 'success');
} else {
    // Remove from wishlist
    wishlist.splice(index, 1);
    showNotification(`${product.name} removed from wishlist`, 'info');
}

updateWishlistCount();

// Update wishlist button state
const buttons = document.querySelectorAll(`.wishlist-toggle[data-id="${productId}"]`);
buttons.forEach(button => {
    const icon = button.querySelector('i');
    if (index === -1) {
        icon.classList.remove('far');
        icon.classList.add('fas', 'text-red-400');
    } else {
        icon.classList.remove('fas', 'text-red-400');
        icon.classList.add('far');
    }
});
}

// Show product detail modal
function showProductDetail(productId) {
const product = products.find(p => p.id === productId);
if (!product) return;

document.getElementById('detail-title').innerHTML = `<span class="gradient-text">${product.name}</span>`;

const detailContent = document.getElementById('product-detail-content');
const isOutOfStock = product.stock === 0;

detailContent.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
            <div class="product-image-container rounded-2xl overflow-hidden mb-6">
                <img src="${product.image}" alt="${product.name}" class="w-full h-auto">
            </div>
            <div class="grid grid-cols-3 gap-4">
                <div class="col-span-3">
                    <h4 class="font-bold mb-3">Available Colors</h4>
                    <div class="flex flex-wrap gap-3">
                        ${product.colors.map(color => `
                            <label class="color-option relative">
                                <input type="radio" name="detail-color-${product.id}" value="${color}" class="sr-only" ${product.colors[0] === color ? 'checked' : ''}>
                                <span class="block w-12 h-12 rounded-xl border-2 border-slate-800" style="background: ${getColorValue(color)}"></span>
                                <span class="block text-xs text-center mt-2">${color}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                
                <div class="col-span-3 mt-4">
                    <h4 class="font-bold mb-3">Select Size</h4>
                    <div class="grid grid-cols-5 gap-2">
                        ${product.sizes.map(size => `
                            <label class="size-option relative">
                                <input type="radio" name="detail-size-${product.id}" value="${size}" class="sr-only" ${product.sizes[0] === size ? 'checked' : ''}>
                                <span class="block w-full py-3 text-center rounded-xl glass-card cursor-pointer">${size}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <div class="mb-6">
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <h2 class="text-xl font-bold">${product.name}</h2>
                        <div class="flex items-center mt-2">
                            <div class="flex text-yellow-400 mr-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star-half-alt"></i>
                            </div>
                            <span class="text-gray-400">(42 reviews)</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="text-3xl font-bold gradient-text">৳${product.discountPrice.toFixed(2)}</div>
                        ${product.discountPercent > 0 ? `
                            <div class="flex items-center justify-end mt-1">
                                <span class="text-gray-400 line-through mr-2">৳${product.regularPrice.toFixed(2)}</span>
                                <span class="px-2 py-1 rounded-full text-xs bg-red-500/20 text-red-400">Save ${product.discountPercent}%</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <p class="text-gray-300 mb-6">${product.description}</p>
                
                <div class="mb-6">
                    <div class="flex justify-between text-sm mb-1">
                        <span class="${isOutOfStock ? 'text-red-400' : product.stock <= 5 ? 'text-yellow-400' : 'text-green-400'}">
                            ${isOutOfStock ? 'Out of Stock' : product.stock <= 5 ? `Low Stock (${product.stock} left)` : 'In Stock'}
                        </span>
                        <span class="text-gray-400">${product.sold} sold</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${isOutOfStock ? '0%' : product.stock <= 5 ? (product.stock / 5) * 100 + '%' : '100%'}"></div>
                    </div>
                </div>
            </div>
            
            <div class="glass-card rounded-2xl p-6 mb-6">
                <div class="flex items-center justify-between mb-4">
                    <span class="font-bold">Quantity</span>
                    <div class="flex items-center">
                        <button class="detail-decrease-qty w-10 h-10 flex items-center justify-center rounded-l-lg glass-card hover:bg-white/10">-</button>
                            <span class="w-16 h-10 flex items-center justify-center border-y border-slate-800">1</span>
                            <button class="detail-increase-qty w-10 h-10 flex items-center justify-center rounded-r-lg glass-card hover:bg-white/10">+</button>
                        </div>
                    </div>
                    
                    <div class="space-y-3">
                        <button class="detail-add-to-cart w-full py-4 rounded-xl bg-blue-500 hover:bg-blue-600 transition ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                            ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                        <button class="w-full py-4 rounded-xl glass-card hover:bg-white/10 transition">
                            Add to Wishlist
                        </button>
                    </div>
                </div>
                
                <div class="space-y-4">
                    <div class="flex items-start">
                        <div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mr-4">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div>
                            <h4 class="font-bold mb-1">Free Shipping</h4>
                            <p class="text-gray-400 text-sm">Free shipping on orders over ৳100</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start">
                        <div class="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mr-4">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div>
                            <h4 class="font-bold mb-1">2-Year Warranty</h4>
                            <p class="text-gray-400 text-sm">Quality guaranteed with our warranty</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start">
                        <div class="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mr-4">
                            <i class="fas fa-exchange-alt"></i>
                        </div>
                        <div>
                            <h4 class="font-bold mb-1">Easy Returns</h4>
                            <p class="text-gray-400 text-sm">30-day return policy, no questions asked</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Open modal
    document.getElementById('product-detail-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add event listeners for detail modal buttons
    const decreaseBtn = detailContent.querySelector('.detail-decrease-qty');
    const increaseBtn = detailContent.querySelector('.detail-increase-qty');
    const qtyDisplay = detailContent.querySelector('.detail-decrease-qty').nextElementSibling;
    const addToCartBtn = detailContent.querySelector('.detail-add-to-cart');
    
    let quantity = 1;
    
    decreaseBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyDisplay.textContent = quantity;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        if (quantity < product.stock) {
            quantity++;
            qtyDisplay.textContent = quantity;
        }
    });
    
    addToCartBtn.addEventListener('click', () => {
        if (isOutOfStock) return;
        
        // Get selected color and size
        const colorInput = detailContent.querySelector(`input[name="detail-color-${product.id}"]:checked`);
        const sizeInput = detailContent.querySelector(`input[name="detail-size-${product.id}"]:checked`);
        const color = colorInput ? colorInput.value : product.colors[0];
        const size = sizeInput ? sizeInput.value : product.sizes[0];
        
        // Add to cart with quantity
        const existingItemIndex = cart.findIndex(item => item.id === product.id);
        
        if (existingItemIndex !== -1) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                quantity: quantity,
                color: color,
                size: size
            });
        }
        
        updateCartCount();
        showNotification(`${quantity} x ${product.name} added to cart!`, 'success');
        
        // Close modal
        document.getElementById('product-detail-modal').classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Get color value for display
function getColorValue(color) {
    const colorMap = {
        'Navy Blue': '#1e3a8a',
        'Classic White': '#ffffff',
        'Charcoal Gray': '#4b5563',
        'Dark Indigo': '#3730a3',
        'Black Wash': '#000000',
        'Navy': '#1e3a8a',
        'Charcoal': '#4b5563',
        'Camel': '#d69e2e',
        'Black': '#000000',
        'White': '#ffffff',
        'Burgundy': '#9d174d',
        'Brown': '#78350f',
        'Tan': '#d97706',
        'Gray': '#6b7280'
    };
    return colorMap[color] || '#cccccc';
}

// Apply promo code
function applyPromoCode() {
    const code = promoCode.value.trim().toUpperCase();
    
    if (!code) {
        promoMessage.textContent = 'Please enter a promo code';
        promoMessage.className = 'text-sm text-red-400';
        return;
    }
    
    if (promoCodes[code]) {
        appliedPromo = promoCodes[code];
        promoMessage.textContent = `Promo code applied! ${appliedPromo}% discount added.`;
        promoMessage.className = 'text-sm text-green-400';
        promoCode.classList.add('border-green-500');
        updateCartPreview();
        showNotification('Promo code applied successfully!', 'success');
    } else {
        promoMessage.textContent = 'Invalid promo code';
        promoMessage.className = 'text-sm text-red-400';
        promoCode.classList.remove('border-green-500');
        appliedPromo = null;
        updateCartPreview();
    }
}

// Open checkout modal
function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    const checkoutForm = document.getElementById('checkout-form');
    
    let cartSummary = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        const itemTotal = product.discountPrice * item.quantity;
        subtotal += itemTotal;
        
        cartSummary += `
            <div class="flex justify-between items-center mb-4">
                <div>
                    <h5 class="font-bold">${product.name}</h5>
                    <p class="text-gray-400 text-sm">${item.color}, ${item.size} x ${item.quantity}</p>
                </div>
                <span class="font-bold">৳${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });
    
    // Calculate discount
    let discount = 0;
    if (appliedPromo) {
        discount = subtotal * (appliedPromo / 100);
    }
    
    // Calculate shipping
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const total = subtotal - discount + shipping;
    
    checkoutForm.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h4 class="text-xl font-bold mb-6">Shipping Information</h4>
                
                <div class="space-y-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium mb-2">Full Name</label>
                        <input type="text" id="customer-name" class="w-full py-3 px-4 rounded-xl glass-card border-0 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Smith" required>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium mb-2">Email Address</label>
                        <input type="email" id="customer-email" class="w-full py-3 px-4 rounded-xl glass-card border-0 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="john@example.com" required>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium mb-2">Phone Number</label>
                        <input type="tel" id="customer-phone" class="w-full py-3 px-4 rounded-xl glass-card border-0 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+1 (555) 123-4567" required>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium mb-2">Shipping Address</label>
                        <textarea id="customer-address" rows="3" class="w-full py-3 px-4 rounded-xl glass-card border-0 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="123 Main St, Apt 4B, New York, NY 10001" required></textarea>
                    </div>
                </div>
                
                <h4 class="text-xl font-bold mb-6">Payment Method</h4>
                
                <div class="space-y-3 mb-8">
                    <div class="flex items-center p-4 rounded-xl glass-card hover:bg-white/5 cursor-pointer">
                        <input type="radio" id="cod" name="payment" value="cod" checked class="mr-4">
                        <label for="cod" class="flex-grow cursor-pointer">
                            <div class="font-bold mb-1">Cash on Delivery</div>
                            <div class="text-gray-400 text-sm">Pay when you receive your order</div>
                        </label>
                    </div>
                    
                    <div class="flex items-center p-4 rounded-xl glass-card opacity-50 cursor-not-allowed">
                        <input type="radio" id="card" name="payment" value="card" disabled class="mr-4">
                        <label for="card" class="flex-grow">
                            <div class="font-bold mb-1">Credit/Debit Card</div>
                            <div class="text-gray-400 text-sm">Coming soon</div>
                        </label>
                    </div>
                </div>
            </div>
            
            <div>
                <div class="glass-card rounded-2xl p-6 mb-6">
                    <h4 class="text-xl font-bold mb-6">Order Summary</h4>
                    
                    ${cartSummary}
                    
                    <div class="border-t border-slate-800 pt-6 mt-6">
                        <div class="flex justify-between mb-2">
                            <span class="text-gray-400">Subtotal</span>
                            <span class="font-bold">৳${subtotal.toFixed(2)}</span>
                        </div>
                        
                        ${discount > 0 ? `
                            <div class="flex justify-between mb-2">
                                <span class="text-gray-400">Discount</span>
                                <span class="font-bold text-green-400">-৳${discount.toFixed(2)}</span>
                            </div>
                        ` : ''}
                        
                        <div class="flex justify-between mb-2">
                            <span class="text-gray-400">Shipping</span>
                            <span class="font-bold">${shipping === 0 ? 'FREE' : `৳${shipping.toFixed(2)}`}</span>
                        </div>
                        
                        <div class="flex justify-between text-xl font-bold pt-4 border-t border-slate-800 mt-4">
                            <span>Total</span>
                            <span class="gradient-text">৳${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="mb-6">
                    <div class="flex mb-4">
                        <input type="text" id="checkout-promo-code" placeholder="Enter promo code" class="flex-grow py-3 px-4 rounded-l-xl glass-card border-0 focus:outline-none" value="${promoCode.value || ''}">
                        <button id="apply-checkout-promo" class="bg-blue-500 text-white py-3 px-6 rounded-r-xl hover:bg-blue-600 transition">
                            Apply
                        </button>
                    </div>
                    <p id="checkout-promo-message" class="text-sm"></p>
                </div>
                
                <button id="place-order" class="w-full btn-primary glow-effect py-4">
                    <span class="flex items-center justify-center space-x-2">
                        <span>Place Order</span>
                        <i class="fas fa-lock"></i>
                    </span>
                </button>
            </div>
        </div>
    `;
    
    // Open modal
    document.getElementById('checkout-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add event listeners for checkout form
    document.getElementById('apply-checkout-promo').addEventListener('click', () => {
        const code = document.getElementById('checkout-promo-code').value.trim().toUpperCase();
        applyPromoCodeInCheckout(code);
    });
    
    document.getElementById('place-order').addEventListener('click', placeOrderHandler);
}

// Apply promo code in checkout
function applyPromoCodeInCheckout(code) {
    const messageEl = document.getElementById('checkout-promo-message');
    
    if (!code) {
        messageEl.textContent = 'Please enter a promo code';
        messageEl.className = 'text-sm text-red-400';
        return;
    }
    
    if (promoCodes[code]) {
        appliedPromo = promoCodes[code];
        messageEl.textContent = `Promo code applied! ${appliedPromo}% discount added.`;
        messageEl.className = 'text-sm text-green-400';
        showNotification('Promo code applied successfully!', 'success');
        openCheckoutModal(); // Refresh checkout view
    } else {
        messageEl.textContent = 'Invalid promo code';
        messageEl.className = 'text-sm text-red-400';
        appliedPromo = null;
        openCheckoutModal(); // Refresh checkout view
    }
}

// Place order handler
function placeOrderHandler() {
    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Validate form
    if (!name || !email || !phone || !address) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Build order summary for WhatsApp
    let orderSummary = `*New Order from RayHan*%0A%0A`;
    orderSummary += `*Customer Information:*%0A`;
    orderSummary += `Name: ${name}%0A`;
    orderSummary += `Email: ${email}%0A`;
    orderSummary += `Phone: ${phone}%0A`;
    orderSummary += `Address: ${address}%0A`;
    orderSummary += `Payment Method: ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}%0A%0A`;
    orderSummary += `*Order Items:*%0A`;
    
    let subtotal = 0;
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        const itemTotal = product.discountPrice * item.quantity;
        subtotal += itemTotal;
        
        orderSummary += `- ${product.name} (${item.color}, ${item.size}) x${item.quantity}: ৳${itemTotal.toFixed(2)}%0A`;
    });
    
    // Calculate discount
    let discount = 0;
    if (appliedPromo) {
        discount = subtotal * (appliedPromo / 100);
    }
    
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const total = subtotal - discount + shipping;
    
    orderSummary += `%0A`;
    orderSummary += `Subtotal: ৳${subtotal.toFixed(2)}%0A`;
    if (discount > 0) {
        orderSummary += `Discount: -৳${discount.toFixed(2)}%0A`;
    }
    orderSummary += `Shipping: ${shipping === 0 ? 'FREE' : '৳' + shipping.toFixed(2)}%0A`;
    orderSummary += `*Total: ৳${total.toFixed(2)}*%0A%0A`;
    orderSummary += `*Order Date:* ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`;
    
    // WhatsApp integration
    const whatsappNumber = "1234567890"; // Replace with actual number
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${orderSummary}`;
    
    // Clear cart
    cart = [];
    appliedPromo = null;
    updateCartCount();
    
    // Close modal
    document.getElementById('checkout-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Show success message with WhatsApp option
    showNotification('Order placed successfully! Opening WhatsApp to confirm...', 'success');
    
    // Open WhatsApp in a new tab after a short delay
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
    }, 1500);
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type === 'error' ? 'bg-red-500/90' : type === 'success' ? 'bg-green-500/90' : 'bg-blue-500/90'} text-white`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : type === 'success' ? 'fa-check-circle' : 'fa-info-circle'} mr-3"></i>
            <span>${message}</span>
        </div>
    `;
    
    notificationContainer.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notificationContainer.removeChild(notification);
        }, 500);
    }, 4000);
}

// Start countdown timer
function startCountdownTimer() {
    const timerElement = document.getElementById('countdown-timer');
    if (!timerElement) return;
    
    // Set countdown to 2 hours, 15 minutes, 45 seconds
    let hours = 2;
    let minutes = 15;
    let seconds = 45;
    
    setInterval(() => {
        // Update seconds
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    // Timer finished
                    hours = 0;
                    minutes = 0;
                    seconds = 0;
                }
            }
        }
        
        // Update display
        const hourDisplay   = timerElement.querySelector('[data-unit="hours"]');
        const minuteDisplay = timerElement.querySelector('[data-unit="minutes"]');
        const secondDisplay = timerElement.querySelector('[data-unit="seconds"]');
        
        if (hourDisplay) hourDisplay.textContent = hours.toString().padStart(2, '0');
        if (minuteDisplay) minuteDisplay.textContent = minutes.toString().padStart(2, '0');
        if (secondDisplay) secondDisplay.textContent = seconds.toString().padStart(2, '0');
    }, 1000);
}

// Setup navbar scroll effect
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// Initialize the app
initApp();