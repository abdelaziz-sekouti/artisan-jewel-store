// Main Application Entry Point
class ArtisanJewelStore {
    constructor() {
        this.cart = [];
        this.products = [];
        this.wishlist = [];
        this.compareList = [];
        this.filters = {
            search: '',
            category: '',
            price: '',
            sort: 'featured'
        };
        this.viewMode = 'grid';
        this.currentPage = 1;
        this.productsPerPage = 12;
        
        this.init();
    }

    init() {
        this.initializeComponents();
        this.loadProducts();
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupPerformanceOptimizations();
        
        // Initialize cart modal
        if (typeof CartModal !== 'undefined') {
            this.cartModal = new CartModal();
        }
    }

    initializeComponents() {
        // Initialize ProductCard instances
        document.querySelectorAll('[data-product]').forEach(element => {
            const productData = JSON.parse(element.dataset.product);
            new ProductCard(element, productData);
        });

        // Initialize SearchFilter if container exists
        const searchContainer = document.getElementById('search-filter-container');
        if (searchContainer) {
            new SearchFilter(searchContainer, {
                onSearch: (filters) => this.handleSearch(filters),
                onFilterChange: (filters) => this.handleFilterChange(filters)
            });
        }

        // Initialize Mobile Menu
        if (typeof MobileMenu !== 'undefined') {
            this.mobileMenu = new MobileMenu();
        }
    }

    async loadProducts() {
        try {
            // In a real application, this would fetch from an API
            // For now, we'll use sample data
            this.products = this.generateSampleProducts();
            this.renderProducts();
        } catch (error) {
            console.error('Failed to load products:', error);
            this.showError('Unable to load products. Please try again later.');
        }
    }

    generateSampleProducts() {
        return [
            {
                id: 1,
                name: "Diamond Solitaire Ring",
                description: "Elegant 18k white gold ring featuring a brilliant-cut diamond",
                price: 2999,
                salePrice: 2499,
                category: "Rings",
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
                rating: 4.8,
                reviews: 127,
                inStock: true,
                badge: "Best Seller"
            },
            {
                id: 2,
                name: "Pearl Drop Earrings",
                description: "Timeless freshwater pearl earrings with gold accents",
                price: 899,
                category: "Earrings",
                image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
                rating: 4.6,
                reviews: 89,
                inStock: true
            },
            {
                id: 3,
                name: "Sapphire Tennis Necklace",
                description: "Luxurious necklace featuring sparkling sapphires and diamonds",
                price: 4999,
                category: "Necklaces",
                image: "https://images.unsplash.com/photo-1599643448532-86c4cf3c0a66?w=400",
                rating: 5.0,
                reviews: 45,
                inStock: false,
                badge: "Limited Edition"
            },
            {
                id: 4,
                name: "Rose Gold Bracelet",
                description: "Delicate rose gold bracelet with diamond accents",
                price: 1599,
                category: "Bracelets",
                image: "https://images.unsplash.com/photo-1611085523198-a0b0e40a5b71?w=400",
                rating: 4.7,
                reviews: 93,
                inStock: true
            },
            {
                id: 5,
                name: "Vintage Brooch",
                description: "Art deco inspired brooch with emerald center stone",
                price: 799,
                category: "Brooches",
                image: "https://images.unsplash.com/photo-1529696109002-4ded80f031c3?w=400",
                rating: 4.5,
                reviews: 32,
                inStock: true
            },
            {
                id: 6,
                name: "Gold Anklet",
                description: "Elegant 14k gold anklet with charm details",
                price: 399,
                category: "Anklets",
                image: "https://images.unsplash.com/photo-1611596572262-f6e11873bf80?w=400",
                rating: 4.4,
                reviews: 67,
                inStock: true
            }
        ];
    }

    renderProducts() {
        const container = document.getElementById('products-grid');
        if (!container) return;

        const filteredProducts = this.getFilteredProducts();
        
        container.innerHTML = filteredProducts.map(product => `
            <div class="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer product-card" data-product-id="${product.id}">
                <div class="relative overflow-hidden h-80">
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                         loading="lazy"
                         decoding="async">
                    ${product.badge ? `
                        <div class="absolute top-4 left-4">
                            <span class="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                                ${product.badge}
                            </span>
                        </div>
                    ` : ''}
                    <div class="absolute top-4 right-4 flex flex-col space-y-2">
                        <button class="quick-view-btn bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-jewel-gold hover:text-white transition-colors" 
                                data-product-id="${product.id}"
                                aria-label="Quick view">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="wishlist-btn bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-jewel-gold hover:text-white transition-colors" 
                                data-product-id="${product.id}"
                                aria-label="Add to wishlist">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                    <div class="absolute bottom-4 left-4">
                        <span class="bg-jewel-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                            ${product.category}
                        </span>
                    </div>
                    ${!product.inStock ? '<div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"><span class="text-white font-bold text-lg">Out of Stock</span></div>' : ''}
                </div>
                <div class="p-6">
                    <h3 class="font-serif text-xl font-semibold mb-2">${product.name}</h3>
                    <div class="flex items-center space-x-2 mb-2">
                        <div class="flex">
                            ${this.renderStars(product.rating)}
                        </div>
                        <span class="text-sm text-gray-600">(${product.reviews})</span>
                    </div>
                    <p class="text-gray-600 mb-4 text-sm">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <div class="flex items-center space-x-2">
                            <span class="text-2xl font-bold text-jewel-charcoal">
                                $${(product.salePrice || product.price).toLocaleString()}
                            </span>
                            ${product.salePrice ? `
                                <span class="text-lg text-gray-400 line-through">$${product.price.toLocaleString()}</span>
                                <span class="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">SALE</span>
                            ` : ''}
                        </div>
                        <button class="add-to-cart bg-jewel-charcoal text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2" 
                                data-product-id="${product.id}" 
                                ${!product.inStock ? 'disabled' : ''}>
                            <i class="fas fa-shopping-bag"></i>
                            <span>${product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        this.attachProductEventListeners();
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star text-yellow-400 text-sm"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt text-yellow-400 text-sm"></i>';
        }
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star text-yellow-400 text-sm"></i>';
        }
        
        return `<div class="flex">${stars}</div>`;
    }

    attachProductEventListeners() {
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(button.dataset.productId);
                this.addToCart(productId);
            });
        });

        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(button.dataset.productId);
                this.toggleWishlist(productId);
            });
        });

        // Quick view buttons
        document.querySelectorAll('.quick-view-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(button.dataset.productId);
                this.showQuickView(productId);
            });
        });

        // Product card clicks
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart') && 
                    !e.target.closest('.wishlist-btn') && 
                    !e.target.closest('.quick-view-btn')) {
                    const productId = parseInt(card.dataset.productId);
                    this.viewProductDetail(productId);
                }
            });
        });
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product || !product.inStock) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.updateCartUI();
        this.showNotification(`${product.name} added to cart!`, 'success');
        this.trackEvent('add_to_cart', { product_id: productId });
    }

    toggleWishlist(productId) {
        const index = this.wishlist.indexOf(productId);
        const product = this.products.find(p => p.id === productId);
        
        if (index > -1) {
            this.wishlist.splice(index, 1);
            this.showNotification(`${product.name} removed from wishlist`, 'info');
        } else {
            this.wishlist.push(productId);
            this.showNotification(`${product.name} added to wishlist!`, 'success');
        }

        this.updateWishlistUI(productId, index === -1);
    }

    showQuickView(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        // Create quick view modal
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <h2 class="font-serif text-2xl font-bold">${product.name}</h2>
                        <button class="text-gray-500 hover:text-gray-700" onclick="this.closest('.fixed').remove()">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div>
                            <img src="${product.image}" alt="${product.name}" class="w-full rounded-lg">
                        </div>
                        <div>
                            <p class="text-gray-600 mb-4">${product.description}</p>
                            <div class="flex items-center space-x-2 mb-4">
                                <div class="flex">${this.renderStars(product.rating)}</div>
                                <span class="text-sm text-gray-600">(${product.reviews} reviews)</span>
                            </div>
                            <div class="mb-6">
                                <span class="text-3xl font-bold text-jewel-charcoal">
                                    $${(product.salePrice || product.price).toLocaleString()}
                                </span>
                                ${product.salePrice ? `
                                    <span class="text-lg text-gray-400 line-through ml-2">$${product.price.toLocaleString()}</span>
                                ` : ''}
                            </div>
                            <button class="w-full bg-jewel-charcoal text-white py-3 rounded-lg hover:bg-gray-800 transition-colors" 
                                    onclick="window.store.addToCart(${productId}); this.closest('.fixed').remove();">
                                <i class="fas fa-shopping-bag mr-2"></i>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    viewProductDetail(productId) {
        // In a real application, this would navigate to a product detail page
        console.log('View product detail:', productId);
    }

    getFilteredProducts() {
        let filtered = [...this.products];

        // Search filter
        if (this.filters.search) {
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                product.description.toLowerCase().includes(this.filters.search.toLowerCase())
            );
        }

        // Category filter
        if (this.filters.category) {
            filtered = filtered.filter(product => product.category === this.filters.category);
        }

        // Price filter
        if (this.filters.price) {
            const [min, max] = this.filters.price.split('-').map(p => p.replace('+', ''));
            filtered = filtered.filter(product => {
                const price = product.salePrice || product.price;
                if (max) {
                    return price >= parseInt(min) && price <= parseInt(max);
                } else {
                    return price >= parseInt(min);
                }
            });
        }

        // Sort
        switch (this.filters.sort) {
            case 'price-low':
                filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
                break;
            case 'price-high':
                filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
        }

        return filtered;
    }

    handleSearch(filters) {
        this.filters = { ...filters };
        this.renderProducts();
    }

    handleFilterChange(filters) {
        this.filters = { ...filters };
        this.renderProducts();
    }

    updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        const mobileCartCount = document.getElementById('mobile-cart-count');
        const cartTotal = document.getElementById('cart-total');
        
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }

        if (mobileCartCount) {
            mobileCartCount.textContent = totalItems;
            mobileCartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }

        if (cartTotal) {
            const total = this.cart.reduce((sum, item) => sum + ((item.salePrice || item.price) * item.quantity), 0);
            cartTotal.textContent = `$${total.toLocaleString()}`;
        }
    }

    updateWishlistUI(productId, isAdded) {
        const button = document.querySelector(`.wishlist-btn[data-product-id="${productId}"]`);
        if (button) {
            const icon = button.querySelector('i');
            if (isAdded) {
                button.classList.add('bg-jewel-gold', 'text-white');
                icon.classList.remove('far');
                icon.classList.add('fas');
            } else {
                button.classList.remove('bg-jewel-gold', 'text-white');
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        }
    }

    setupEventListeners() {
        // Mobile menu toggle
        this.setupMobileMenu();

        // Cart button
        const cartBtn = document.getElementById('cart-btn');
        if (cartBtn && this.cartModal) {
            cartBtn.addEventListener('click', () => {
                this.cartModal.open(this.cart);
            });
        }

        // Cart button in mobile menu
        const mobileCartBtn = document.querySelector('[data-action="mobile-cart"]');
        if (mobileCartBtn && this.cartModal) {
            mobileCartBtn.addEventListener('click', () => {
                this.closeMobileMenu();
                this.cartModal.open(this.cart);
            });
        }

        // Account button in mobile menu
        const mobileAccountBtn = document.querySelector('[data-action="mobile-account"]');
        if (mobileAccountBtn) {
            mobileAccountBtn.addEventListener('click', () => {
                this.closeMobileMenu();
                // Navigate to account page or show account modal
                console.log('Navigate to account page');
            });
        }

        // Search functionality
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce((e) => {
                this.handleSearch({ ...this.filters, search: e.target.value });
            }, 300));
        }

        // Handle mobile menu navigation clicks
        this.setupMobileNavigation();
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
        
        if (!mobileMenuBtn || !mobileMenuOverlay) return;

        // Open mobile menu
        mobileMenuBtn.addEventListener('click', () => {
            this.openMobileMenu();
        });

        // Close mobile menu via close button
        if (closeMobileMenuBtn) {
            closeMobileMenuBtn.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }

        // Close mobile menu via overlay click
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu via Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMobileMenuOpen()) {
                this.closeMobileMenu();
            }
        });
    }

    openMobileMenu() {
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        
        if (mobileMenuOverlay) {
            mobileMenuOverlay.classList.remove('translate-x-full', 'hidden');
            mobileMenuOverlay.classList.add('translate-x-0');
            mobileMenuOverlay.setAttribute('aria-hidden', 'false');
            
            // Prevent body scroll
            document.body.classList.add('menu-open');
            
            // Update hamburger icon to X
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                    icon.classList.add('text-jewel-gold');
                }
            }

            // Animate mobile menu items
            this.animateMobileMenuItems();
        }
    }

    closeMobileMenu() {
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        
        if (mobileMenuOverlay) {
            mobileMenuOverlay.classList.add('translate-x-full');
            mobileMenuOverlay.classList.remove('translate-x-0');
            mobileMenuOverlay.setAttribute('aria-hidden', 'true');
            
            // Re-enable body scroll
            document.body.classList.remove('menu-open');
            
            // Update hamburger icon back to bars
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times', 'text-jewel-gold');
                    icon.classList.add('fa-bars');
                }
            }
        }
    }

    isMobileMenuOpen() {
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        return mobileMenuOverlay && !mobileMenuOverlay.classList.contains('translate-x-full');
    }

    animateMobileMenuItems() {
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                link.style.opacity = '1';
                link.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }

    setupMobileNavigation() {
        // Close mobile menu when navigation links are clicked
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Handle mobile dropdown menus if any
        const dropdownToggles = document.querySelectorAll('[data-mobile-dropdown]');
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = toggle.getAttribute('data-mobile-dropdown');
                const dropdown = document.getElementById(targetId);
                
                if (dropdown) {
                    const isExpanded = dropdown.classList.contains('expanded');
                    
                    // Close all other dropdowns
                    document.querySelectorAll('.mobile-dropdown').forEach(d => {
                        d.classList.remove('expanded');
                        d.style.maxHeight = '0';
                    });
                    
                    // Toggle current dropdown
                    if (!isExpanded) {
                        dropdown.classList.add('expanded');
                        dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                    } else {
                        dropdown.style.maxHeight = '0';
                    }
                }
            });
        });
    }

    initializeAnimations() {
        if (typeof gsap !== 'undefined') {
            // Hero animations
            gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1 });
            gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, delay: 0.2 });
            gsap.from('.hero-cta', { opacity: 0, y: 30, duration: 1, delay: 0.4 });

            // Product cards animation
            gsap.from('.product-card', { 
                opacity: 0, 
                y: 50, 
                duration: 0.8, 
                stagger: 0.1 
            });

            // Scroll animations
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.utils.toArray('.feature-card').forEach(card => {
                    gsap.from(card, {
                        opacity: 0,
                        y: 50,
                        duration: 0.8,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 80%'
                        }
                    });
                });
            }
        }
    }

    setupPerformanceOptimizations() {
        // Lazy loading for images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // Debounce scroll events
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }
            scrollTimeout = setTimeout(() => {
                // Handle scroll-dependent animations
            }, 100);
        }, { passive: true });
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 
            type === 'error' ? 'bg-red-500 text-white' : 
            'bg-blue-500 text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    trackEvent(eventName, data = {}) {
        // In a real application, this would send to Google Analytics or other tracking service
        console.log('Track event:', eventName, data);
        
        // Example: gtag('event', eventName, data);
    }
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.store = new ArtisanJewelStore();
    window.formatCurrency = formatCurrency;
    window.debounce = debounce;
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ArtisanJewelStore;
}