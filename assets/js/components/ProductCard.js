// Product Card Component
class ProductCard {
    constructor(element, productData, options = {}) {
        this.element = element;
        this.product = productData;
        this.options = {
            enableWishlist: true,
            enableCompare: true,
            enableQuickView: true,
            ...options
        };
        this.isWishlisted = false;
        this.isCompared = false;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
        this.checkInitialState();
    }

    render() {
        const priceHtml = this.product.salePrice ? `
            <div class="flex items-center space-x-2">
                <span class="text-2xl font-bold text-jewel-charcoal">$${this.product.salePrice.toLocaleString()}</span>
                <span class="text-lg text-gray-400 line-through">$${this.product.price.toLocaleString()}</span>
                <span class="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">SALE</span>
            </div>
        ` : `<span class="text-2xl font-bold text-jewel-charcoal">$${this.product.price.toLocaleString()}</span>`;

        const badgeHtml = this.product.badge ? `
            <div class="absolute top-4 left-4">
                <span class="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                    ${this.product.badge}
                </span>
            </div>
        ` : '';

        this.element.innerHTML = `
            <div class="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer product-card" data-product-id="${this.product.id}">
                <div class="relative overflow-hidden h-80">
                    <img src="${this.product.image}" 
                         alt="${this.product.name}" 
                         class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                         loading="lazy"
                         decoding="async">
                    ${badgeHtml}
                    <div class="absolute top-4 right-4 flex flex-col space-y-2">
                        ${this.options.enableQuickView ? `
                            <button class="quick-view-btn bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-jewel-gold hover:text-white transition-colors" 
                                    data-product-id="${this.product.id}"
                                    aria-label="Quick view">
                                <i class="fas fa-eye"></i>
                            </button>
                        ` : ''}
                        ${this.options.enableWishlist ? `
                            <button class="wishlist-btn bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-jewel-gold hover:text-white transition-colors" 
                                    data-product-id="${this.product.id}"
                                    aria-label="Add to wishlist">
                                <i class="far fa-heart"></i>
                            </button>
                        ` : ''}
                        ${this.options.enableCompare ? `
                            <button class="compare-btn bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-jewel-gold hover:text-white transition-colors" 
                                    data-product-id="${this.product.id}"
                                    aria-label="Compare product">
                                <i class="fas fa-balance-scale"></i>
                            </button>
                        ` : ''}
                    </div>
                    <div class="absolute bottom-4 left-4">
                        <span class="bg-jewel-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                            ${this.product.category}
                        </span>
                    </div>
                    ${!this.product.inStock ? '<div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"><span class="text-white font-bold text-lg">Out of Stock</span></div>' : ''}
                </div>
                <div class="p-6">
                    <h3 class="font-serif text-xl font-semibold mb-2">${this.product.name}</h3>
                    <div class="flex items-center space-x-2 mb-2">
                        ${this.renderStars()}
                        <span class="text-sm text-gray-600">(${this.product.reviews})</span>
                    </div>
                    <p class="text-gray-600 mb-4 text-sm">${this.product.description}</p>
                    <div class="flex justify-between items-center">
                        ${priceHtml}
                        <button class="add-to-cart bg-jewel-charcoal text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2" 
                                data-product-id="${this.product.id}" 
                                ${!this.product.inStock ? 'disabled' : ''}>
                            <i class="fas fa-shopping-bag"></i>
                            <span>${this.product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderStars() {
        const fullStars = Math.floor(this.product.rating);
        const hasHalfStar = this.product.rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star text-yellow-400 text-sm"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt text-yellow-400 text-sm"></i>';
        }
        const emptyStars = 5 - Math.ceil(this.product.rating);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star text-yellow-400 text-sm"></i>';
        }
        
        return `<div class="flex">${stars}</div>`;
    }

    bindEvents() {
        // Add to cart button
        const addToCartBtn = this.element.querySelector('.add-to-cart');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleAddToCart();
            });
        }

        // Wishlist button
        const wishlistBtn = this.element.querySelector('.wishlist-btn');
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleWishlist();
            });
        }

        // Quick view button
        const quickViewBtn = this.element.querySelector('.quick-view-btn');
        if (quickViewBtn) {
            quickViewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleQuickView();
            });
        }

        // Compare button
        const compareBtn = this.element.querySelector('.compare-btn');
        if (compareBtn) {
            compareBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleCompare();
            });
        }

        // Product card click
        this.element.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart') && 
                !e.target.closest('.wishlist-btn') && 
                !e.target.closest('.quick-view-btn') &&
                !e.target.closest('.compare-btn')) {
                this.handleProductClick();
            }
        });

        // Hover effects
        this.element.addEventListener('mouseenter', () => this.handleMouseEnter());
        this.element.addEventListener('mouseleave', () => this.handleMouseLeave());
    }

    checkInitialState() {
        // Check if product is already in wishlist or compare
        if (window.store) {
            this.isWishlisted = window.store.wishlist.includes(this.product.id);
            this.isCompared = window.store.compareList.includes(this.product.id);
            this.updateButtonStates();
        }
    }

    handleAddToCart() {
        if (!this.product.inStock) return;

        if (window.store) {
            window.store.addToCart(this.product.id);
        }
        
        // Add animation
        this.animateButton(this.element.querySelector('.add-to-cart'));
    }

    toggleWishlist() {
        if (window.store) {
            window.store.toggleWishlist(this.product.id);
            this.isWishlisted = !this.isWishlisted;
            this.updateWishlistButton();
        }
        
        this.animateButton(this.element.querySelector('.wishlist-btn'));
    }

    toggleCompare() {
        if (window.store) {
            window.store.toggleCompare(this.product.id);
            this.isCompared = !this.isCompared;
            this.updateCompareButton();
        }
        
        this.animateButton(this.element.querySelector('.compare-btn'));
    }

    handleQuickView() {
        if (window.store && window.store.showQuickView) {
            window.store.showQuickView(this.product.id);
        }
        
        this.animateButton(this.element.querySelector('.quick-view-btn'));
    }

    handleProductClick() {
        // Navigate to product detail page
        console.log('Product clicked:', this.product);
        // In a real implementation, this would navigate to product detail page
    }

    handleMouseEnter() {
        this.element.style.transform = 'translateY(-8px)';
        this.element.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }

    handleMouseLeave() {
        this.element.style.transform = 'translateY(0)';
        this.element.style.boxShadow = '';
    }

    updateButtonStates() {
        this.updateWishlistButton();
        this.updateCompareButton();
    }

    updateWishlistButton() {
        const wishlistBtn = this.element.querySelector('.wishlist-btn');
        const icon = wishlistBtn.querySelector('i');
        
        if (this.isWishlisted) {
            wishlistBtn.classList.add('bg-jewel-gold', 'text-white');
            wishlistBtn.classList.remove('hover:bg-jewel-gold', 'hover:text-white');
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            wishlistBtn.classList.remove('bg-jewel-gold', 'text-white');
            wishlistBtn.classList.add('hover:bg-jewel-gold', 'hover:text-white');
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    }

    updateCompareButton() {
        const compareBtn = this.element.querySelector('.compare-btn');
        
        if (this.isCompared) {
            compareBtn.classList.add('bg-jewel-gold', 'text-white');
            compareBtn.classList.remove('hover:bg-jewel-gold', 'hover:text-white');
        } else {
            compareBtn.classList.remove('bg-jewel-gold', 'text-white');
            compareBtn.classList.add('hover:bg-jewel-gold', 'hover:text-white');
        }
    }

    animateButton(button) {
        if (!button) return;
        
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }

    updateProduct(product) {
        this.product = { ...this.product, ...product };
        this.render();
        this.bindEvents();
        this.checkInitialState();
    }

    destroy() {
        this.element.removeEventListener('click', this.handleProductClick);
        this.element.removeEventListener('mouseenter', this.handleMouseEnter);
        this.element.removeEventListener('mouseleave', this.handleMouseLeave);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductCard;
}