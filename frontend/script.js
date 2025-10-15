// Global state
let products = [];
let currentUser = 'user1';
let filteredProducts = [];
let recommendations = [];

// DOM elements
const productGrid = document.getElementById('productGrid');
const recommendationsGrid = document.getElementById('recommendations');
const userSelect = document.getElementById('userSelect');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const priceDisplay = document.getElementById('priceDisplay');
const loading = document.getElementById('loading');
const productModal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize the application
async function init() {
    try {
        showLoading();
        await loadProducts();
        await loadRecommendations();
        setupEventListeners();
        hideLoading();
    } catch (error) {
        console.error('Failed to initialize:', error);
        showToast('Failed to load products. Please refresh the page.');
        hideLoading();
    }
}

// Load products from API
async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        
        products = await response.json();
        filteredProducts = [...products];
        renderProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        throw error;
    }
}

// Load recommendations for current user
async function loadRecommendations() {
    try {
        showLoading('Loading recommendations...');
        const response = await fetch(`/api/recommendations/${currentUser}`);
        if (!response.ok) throw new Error('Failed to fetch recommendations');
        
        recommendations = await response.json();
        renderRecommendations();
    } catch (error) {
        console.error('Error loading recommendations:', error);
        showToast('Failed to load recommendations.');
    } finally {
        hideLoading();
    }
}

// Render products in the grid
function renderProducts() {
    productGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
    
    // Add fade-in animation
    productGrid.classList.add('fade-in');
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" 
             onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-category">${product.category}</span>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="viewProduct(${product.id})">
                    👁️ View Details
                </button>
                <button class="btn btn-secondary" onclick="trackProduct(${product.id}, 'click')">
                    ❤️ Like
                </button>
            </div>
        </div>
    `;
    
    // Add click tracking for view
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.product-actions')) {
            trackProduct(product.id, 'view');
        }
    });
    
    return card;
}

// Render recommendations
function renderRecommendations() {
    recommendationsGrid.innerHTML = '';
    
    if (recommendations.length === 0) {
        recommendationsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: rgba(255,255,255,0.8); padding: 2rem;">
                <p>No recommendations available. Start browsing products to get personalized suggestions!</p>
            </div>
        `;
        return;
    }
    
    recommendations.forEach((recommendation, index) => {
        const recCard = createRecommendationCard(recommendation, index);
        recommendationsGrid.appendChild(recCard);
    });
    
    // Add fade-in animation
    recommendationsGrid.classList.add('fade-in');
}

// Create a recommendation card
function createRecommendationCard(recommendation, index) {
    const card = document.createElement('div');
    card.className = 'recommendation-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="recommendation-explanation">
            ${recommendation.explanation || 'We think you\'ll love this product!'}
        </div>
        <img src="${recommendation.image}" alt="${recommendation.name}" class="product-image" 
             onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
        <div class="product-info">
            <h3 class="product-name">${recommendation.name}</h3>
            <span class="product-category">${recommendation.category}</span>
            <p class="product-description">${recommendation.description}</p>
            <div class="product-price">$${recommendation.price.toLocaleString()}</div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="viewProduct(${recommendation.id})">
                    👁️ View Details
                </button>
                <button class="btn btn-secondary" onclick="trackProduct(${recommendation.id}, 'click')">
                    ❤️ Like
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Track user behavior
async function trackProduct(productId, action) {
    try {
        await fetch('/api/behavior', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: currentUser,
                action: action,
                productId: productId
            })
        });
        
        if (action === 'click') {
            showToast('Product liked! This helps us improve recommendations.');
        }
        
        // Reload recommendations after tracking behavior
        if (action === 'view' || action === 'click') {
            setTimeout(() => loadRecommendations(), 1000);
        }
    } catch (error) {
        console.error('Error tracking behavior:', error);
    }
}

// View product details in modal
async function viewProduct(productId) {
    try {
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) throw new Error('Product not found');
        
        const product = await response.json();
        
        // Generate explanation for this specific product
        let explanation = '';
        try {
            const explainResponse = await fetch('/api/explain', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    productId: productId,
                    userId: currentUser
                })
            });
            
            if (explainResponse.ok) {
                const explainData = await explainResponse.json();
                explanation = explainData.explanation;
            }
        } catch (error) {
            console.error('Error generating explanation:', error);
        }
        
        showProductModal(product, explanation);
        trackProduct(productId, 'view');
    } catch (error) {
        console.error('Error viewing product:', error);
        showToast('Failed to load product details.');
    }
}

// Show product modal
function showProductModal(product, explanation = '') {
    modalContent.innerHTML = `
        <div style="padding: 2rem;">
            <img src="${product.image}" alt="${product.name}" 
                 style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius); margin-bottom: 1.5rem;"
                 onerror="this.src='https://via.placeholder.com/600x300?text=No+Image'">
            
            <h2 style="margin-bottom: 0.5rem; color: var(--text-primary);">${product.name}</h2>
            <span class="product-category" style="margin-bottom: 1rem; display: inline-block;">${product.category}</span>
            
            <div class="product-price" style="font-size: 1.5rem; margin-bottom: 1.5rem;">$${product.price.toLocaleString()}</div>
            
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;">${product.description}</p>
            
            ${explanation ? `
                <div style="background: linear-gradient(135deg, var(--primary-color), var(--primary-dark)); 
                           color: white; padding: 1rem; border-radius: var(--radius); margin-bottom: 1.5rem;">
                    <h4 style="margin-bottom: 0.5rem;">💡 Why we recommend this:</h4>
                    <p style="font-style: italic; margin: 0;">${explanation}</p>
                </div>
            ` : ''}
            
            <div style="display: flex; gap: 1rem;">
                <button class="btn btn-primary" onclick="trackProduct(${product.id}, 'click'); closeModal();">
                    ❤️ Add to Favorites
                </button>
                <button class="btn btn-secondary" onclick="closeModal();">
                    Close
                </button>
            </div>
        </div>
    `;
    
    productModal.classList.remove('hidden');
    productModal.classList.add('show');
}

// Close modal
function closeModal() {
    productModal.classList.remove('show');
    setTimeout(() => {
        productModal.classList.add('hidden');
    }, 200);
}

// Filter products
function filterProducts() {
    const category = categoryFilter.value;
    const maxPrice = parseInt(priceFilter.value);
    
    filteredProducts = products.filter(product => {
        const categoryMatch = !category || product.category === category;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });
    
    renderProducts();
}

// Show loading state
function showLoading(message = 'Loading...') {
    loading.querySelector('p').textContent = message;
    loading.classList.remove('hidden');
}

// Hide loading state
function hideLoading() {
    loading.classList.add('hidden');
}

// Show toast notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // User selection
    userSelect.addEventListener('change', async (e) => {
        currentUser = e.target.value;
        showToast(`Switched to ${e.target.options[e.target.selectedIndex].text}`);
        await loadRecommendations();
    });
    
    // Filters
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('input', (e) => {
        priceDisplay.textContent = `Max: $${parseInt(e.target.value).toLocaleString()}`;
        filterProducts();
    });
    
    // Modal close
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeModal();
        }
    });
    
    // Close button
    productModal.querySelector('.close').addEventListener('click', closeModal);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !productModal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// Smooth scroll to recommendations
function scrollToRecommendations() {
    document.querySelector('.recommendations-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to cards
    const style = document.createElement('style');
    style.textContent = `
        .product-card, .recommendation-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .product-card:hover, .recommendation-card:hover {
            transform: translateY(-8px) scale(1.02);
        }
        
        .btn {
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn:hover {
            transform: translateY(-1px);
        }
        
        .btn:active {
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});
