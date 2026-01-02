// Mobile Menu Handler
class MobileMenu {
    constructor() {
        this.isOpen = false;
        this.menuBtn = null;
        this.menuOverlay = null;
        this.closeBtn = null;
        this.init();
    }

    init() {
        this.menuBtn = document.getElementById('mobile-menu-btn');
        this.menuOverlay = document.getElementById('mobile-menu-overlay');
        this.closeBtn = document.getElementById('close-mobile-menu');

        if (!this.menuBtn || !this.menuOverlay) {
            console.warn('Mobile menu elements not found');
            return;
        }

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Open menu
        this.menuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.open();
        });

        // Close menu via close button
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.close();
            });
        }

        // Close menu via overlay click
        this.menuOverlay.addEventListener('click', (e) => {
            if (e.target === this.menuOverlay) {
                this.close();
            }
        });

        // Close menu via Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Close menu when navigation links are clicked
        const mobileLinks = this.menuOverlay.querySelectorAll('.mobile-nav-link, [data-action]');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.close();
            });
        });
    }

    open() {
        if (this.isOpen) return;

        this.menuOverlay.classList.remove('translate-x-full', 'hidden');
        this.menuOverlay.classList.add('translate-x-0');
        this.menuOverlay.setAttribute('aria-hidden', 'false');
        
        // Prevent body scroll
        document.body.classList.add('menu-open');
        
        // Update button icon
        this.updateMenuIcon(true);
        
        // Animate menu items
        this.animateItems();
        
        this.isOpen = true;
    }

    close() {
        if (!this.isOpen) return;

        this.menuOverlay.classList.add('translate-x-full');
        this.menuOverlay.classList.remove('translate-x-0');
        this.menuOverlay.setAttribute('aria-hidden', 'true');
        
        // Enable body scroll
        document.body.classList.remove('menu-open');
        
        // Update button icon
        this.updateMenuIcon(false);
        
        this.isOpen = false;
    }

    updateMenuIcon(isOpen) {
        const icon = this.menuBtn.querySelector('i');
        if (icon) {
            if (isOpen) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times', 'text-jewel-gold');
            } else {
                icon.classList.remove('fa-times', 'text-jewel-gold');
                icon.classList.add('fa-bars');
            }
        }
    }

    animateItems() {
        const items = this.menuOverlay.querySelectorAll('.mobile-nav-link');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }
}

// Initialize mobile menu when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mobileMenu = new MobileMenu();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MobileMenu;
}