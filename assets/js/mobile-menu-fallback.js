// Simple mobile menu fallback
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    
    if (!mobileMenuBtn || !mobileMenuOverlay) {
        console.warn('Mobile menu elements not found');
        return;
    }

    function openMobileMenu() {
        mobileMenuOverlay.classList.remove('translate-x-full', 'hidden');
        mobileMenuOverlay.classList.add('translate-x-0');
        mobileMenuOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('menu-open');
        
        // Update button icon
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times', 'text-jewel-gold');
        }
        
        // Animate menu items
        const items = mobileMenuOverlay.querySelectorAll('.mobile-nav-link');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }

    function closeMobileMenu() {
        mobileMenuOverlay.classList.add('translate-x-full');
        mobileMenuOverlay.classList.remove('translate-x-0');
        mobileMenuOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('menu-open');
        
        // Update button icon
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times', 'text-jewel-gold');
            icon.classList.add('fa-bars');
        }
    }

    // Open menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openMobileMenu();
    });

    // Close menu via close button
    if (closeMobileMenuBtn) {
        closeMobileMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
        });
    }

    // Close menu via overlay click
    mobileMenuOverlay.addEventListener('click', function(e) {
        if (e.target === mobileMenuOverlay) {
            closeMobileMenu();
        }
    });

    // Close menu via Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileMenuOverlay.classList.contains('translate-x-full')) {
            closeMobileMenu();
        }
    });

    // Close menu when navigation links are clicked
    const mobileLinks = mobileMenuOverlay.querySelectorAll('.mobile-nav-link, [data-action]');
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });

    // Initialize menu items with animation starting state
    const items = mobileMenuOverlay.querySelectorAll('.mobile-nav-link');
    items.forEach(function(item) {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.3s ease';
    });
});