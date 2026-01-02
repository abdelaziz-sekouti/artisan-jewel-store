// Cart Modal Component
class CartModal {
    constructor(options = {}) {
        this.options = {
            enableAnimations: true,
            enableCheckout: true,
            ...options
        };
        
        this.isOpen = false;
        this.cart = [];
        this.init();
    }

    init() {
        this.createModal();
        this.bindEvents();
        this.setupKeyboardNavigation();
    }

    createModal() {
        // Create modal HTML if it doesn't exist
        if (document.querySelector('#cart-modal')) return;

        const modalHTML = `
            <div id="cart-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
                <div class="flex items-center justify-center min-h-screen p-4">
                    <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                        <!-- Modal Header -->
                        <div class="flex justify-between items-center p-6 border-b">
                            <h2 class="font-serif text-2xl font-bold text-jewel-charcoal">
                                <i class="fas fa-shopping-cart text-jewel-gold mr-3"></i>
                                Shopping Cart
                            </h2>
                            <button id="close-cart-modal" class="text-gray-500 hover:text-gray-700 transition-colors" aria-label="Close cart">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>
                        
                        <!-- Cart Items -->
                        <div class="flex-1 overflow-y-auto p-6">
                            <div id="cart-items" class="space-y-4">
                                <!-- Cart items will be dynamically added here -->
                            </div>
                            
                            <!-- Empty Cart Message -->
                            <div id="empty-cart" class="text-center py-12 hidden">
                                <i class="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                                <h3 class="font-serif text-xl font-semibold text-gray-600 mb-2">Your cart is empty</h3>
                                <p class="text-gray-500">Discover our exquisite collections and find your perfect piece.</p>
                                <div class="mt-6">
                                    <a href="#collections" class="bg-jewel-charcoal text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors inline-flex items-center space-x-2">
                                        <i class="fas fa-th"></i>
                                        Browse Collections
                                    </a>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Modal Footer -->
                        <div class="border-t p-6">
                            <!-- Cart Summary -->
                            <div class="space-y-3 mb-6">
                                <div class="flex justify-between text-lg font-medium">
                                    <span>Subtotal</span>
                                    <span id="cart-subtotal">$0.00</span>
                                </div>
                                <div class="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span id="cart-shipping">Calculated at checkout</span>
                                </div>
                                <div class="flex justify-between text-sm text-gray-600">
                                    <span>Tax</span>
                                    <span id="cart-tax">Calculated at checkout</span>
                                </div>
                                <div class="flex justify-between text-xl font-bold text-jewel-charcoal pt-3 border-t">
                                    <span>Total</span>
                                    <span id="cart-total">$0.00</span>
                                </div>
                            </div>
                            
                            <!-- Action Buttons -->
                            <div class="flex flex-col sm:flex-row gap-4">
                                <button id="continue-shopping" class="flex-1 border border-jewel-charcoal text-jewel-charcoal py-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <i class="fas fa-arrow-left mr-2"></i>
                                    Continue Shopping
                                </button>
                                ${this.options.enableCheckout ? `
                                    <button id="proceed-to-checkout" class="flex-1 bg-jewel-charcoal text-white py-3 rounded-lg hover:bg-gray-800 transition-colors disabled" disabled>
                                        <i class="fas fa-lock mr-2"></i>
                                        Proceed to Checkout
                                    </button>
                                ` : ''}
                            </div>
                            
                            <!-- Security Badges -->
                            <div class="flex justify-center space-x-4 mt-4">
                                <i class="fab fa-cc-visa text-2xl text-gray-400"></i>
                                <i class="fab fa-cc-mastercard text-2xl text-gray-400"></i>
                                <i class="fab fa-cc-amex text-2xl text-gray-400"></i>
                                <i class="fab fa-cc-paypal text-2xl text-gray-400"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    bindEvents() {
        // Close button
        const closeBtn = document.querySelector('#close-cart-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Continue shopping
        const continueBtn = document.querySelector('#continue-shopping');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => this.close());
        }

        // Proceed to checkout
        const checkoutBtn = document.querySelector('#proceed-to-checkout');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.handleCheckout());
        }

        // Close on outside click
        const modal = document.querySelector('#cart-modal');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.close();
            }
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;

            if (e.key === 'Escape') {
                this.close();
            }
        });
    }

    open(cart = []) {
        this.cart = cart;
        this.isOpen = true;
        
        const modal = document.querySelector('#cart-modal');
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Animate in
            if (this.options.enableAnimations) {
                this.animateIn();
            }
        }

        this.renderCartItems();
        this.updateCartSummary();
        this.updateCheckoutButton();
    }

    close() {
        this.isOpen = false;
        
        const modal = document.querySelector('#cart-modal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Animate out
            if (this.options.enableAnimations) {
                this.animateOut();
            }
        }
    }

    renderCartItems() {
        const cartItemsContainer = document.querySelector('#cart-items');
        const emptyCartMessage = document.querySelector('#empty-cart');
        
        if (!cartItemsContainer) return;

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '';
            emptyCartMessage?.classList.remove('hidden');
            return;
        }

        emptyCartMessage?.classList.add('hidden');

        const cartItemsHTML = this.cart.map((item, index) => `
            <div class="flex flex-col sm:flex-row gap-4 p-4 bg-gray-50 rounded-lg cart-item" data-item-id="${item.id}">
                <div class="w-full sm:w-24 h-24 bg-gray-200 rounded-lg overflow-hidden">
                    <img src="${item.image}" 
                         alt="${item.name}" 
                         class="w-full h-full object-cover">
                </div>
                <div class="flex-1 space-y-2">
                    <div class="flex justify-between items-start">
                        <div>
                            <h4 class="font-semibold text-jewel-charcoal">${item.name}</h4>
                            <p class="text-sm text-gray-600">${item.category}</p>
                        </div>
                        <button class="text-red-500 hover:text-red-700 transition-colors" onclick="window.cartModal.removeItem(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    
                    <div class="flex justify-between items-center">
                        <span class="text-gray-700">Quantity: ${item.quantity}</span>
                        <span class="font-bold text-jewel-charcoal">$${item.price.toLocaleString()}</span>
                    </div>
                    
                    ${item.customization ? `
                        <div class="text-sm text-gray-600">
                            <i class="fas fa-palette mr-2"></i>
                            ${item.customization}
                        </div>
                    ` : ''}
                </div>
            </div>
        `).join('');

        cartItemsContainer.innerHTML = cartItemsHTML;
    }

    updateCartSummary() {
        const subtotalEl = document.querySelector('#cart-subtotal');
        const shippingEl = document.querySelector('#cart-shipping');
        const taxEl = document.querySelector('#cart-tax');
        const totalEl = document.querySelector('#cart-total');

        if (!subtotalEl || !totalEl) return;

        const subtotal = this.calculateSubtotal();
        const shipping = this.calculateShipping();
        const tax = this.calculateTax(subtotal, shipping);
        const total = subtotal + shipping + tax;

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString()}`;
        if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toLocaleString()}`;
        if (taxEl) taxEl.textContent = `$${tax.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `$${total.toLocaleString()}`;
    }

    updateCheckoutButton() {
        const checkoutBtn = document.querySelector('#proceed-to-checkout');
        if (!checkoutBtn) return;

        if (this.cart.length === 0) {
            checkoutBtn.disabled = true;
            checkoutBtn.classList.add('disabled', 'opacity-50', 'cursor-not-allowed');
        } else {
            checkoutBtn.disabled = false;
            checkoutBtn.classList.remove('disabled', 'opacity-50', 'cursor-not-allowed');
        }
    }

    calculateSubtotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    calculateShipping() {
        const subtotal = this.calculateSubtotal();
        // Free shipping on orders over $500
        return subtotal >= 500 ? 0 : 25;
    }

    calculateTax(subtotal, shipping) {
        // 8% tax rate (example)
        return Math.round((subtotal + shipping) * 0.08);
    }

    removeItem(itemId) {
        const itemIndex = this.cart.findIndex(item => item.id === itemId);
        if (itemIndex > -1) return;

        const item = this.cart[itemIndex];
        
        if (confirm(`Remove "${item.name}" from cart?`)) {
            this.cart.splice(itemIndex, 1);
            this.renderCartItems();
            this.updateCartSummary();
            this.updateCheckoutButton();
            
            // Update main cart count
            if (window.store) {
                window.store.updateCartUI();
            }
            
            // Show notification
            this.showNotification(`${item.name} removed from cart`, 'success');
        }
    }

    handleCheckout() {
        if (this.cart.length === 0) return;

        // In a real implementation, this would navigate to checkout
        this.showNotification('Proceeding to checkout...', 'success');
        
        // Store cart data for checkout page
        localStorage.setItem('checkoutCart', JSON.stringify(this.cart));
        
        setTimeout(() => {
            // Navigate to checkout (placeholder)
            console.log('Navigating to checkout with cart:', this.cart);
            this.close();
        }, 1000);
    }

    animateIn() {
        const modal = document.querySelector('#cart-modal .bg-white');
        if (modal) {
            modal.style.transform = 'scale(0.9)';
            modal.style.opacity = '0';
            
            requestAnimationFrame(() => {
                modal.style.transition = 'all 0.3s ease-out';
                modal.style.transform = 'scale(1)';
                modal.style.opacity = '1';
            });
        }
    }

    animateOut() {
        const modal = document.querySelector('#cart-modal .bg-white');
        if (modal) {
            modal.style.transition = 'all 0.3s ease-in';
            modal.style.transform = 'scale(0.9)';
            modal.style.opacity = '0';
        }
    }

    showNotification(message, type = 'info') {
        // Simple notification system
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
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
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    updateCart(newCart) {
        this.cart = newCart;
        if (this.isOpen) {
            this.renderCartItems();
            this.updateCartSummary();
            this.updateCheckoutButton();
        }
    }

    destroy() {
        this.close();
        const modal = document.querySelector('#cart-modal');
        if (modal) {
            modal.remove();
        }
    }
}

// Create global instance
window.cartModal = new CartModal();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CartModal;
}