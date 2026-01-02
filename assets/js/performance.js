// Performance & SEO Optimization Module
class PerformanceOptimizer {
    constructor() {
        this.isInitialized = false;
        this.metrics = {
            lcp: 0,
            fid: 0,
            cls: 0,
            fcp: 0,
            ttfb: 0
        };
        
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        this.optimizeCoreWebVitals();
        this.setupResourceOptimization();
        this.initializeAnalytics();
        this.setupServiceWorker();
        this.preloadCriticalResources();
        
        this.isInitialized = true;
    }

    // LCP (Largest Contentful Paint) Optimization
    optimizeLCP() {
        // Preload critical images
        this.preloadHeroImages();
        
        // Optimize image loading
        document.querySelectorAll('img').forEach(img => {
            img.loading = 'lazy';
            img.decoding = 'async';
            
            // Add proper sizes attribute for responsive images
            if (!img.sizes) {
                img.sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';
            }
        });

        // Preload critical CSS
        this.preloadCriticalCSS();
        
        // Minimize render-blocking resources
        this.minimizeRenderBlocking();
    }

    // FID (First Input Delay) Optimization
    optimizeFID() {
        // Break up long tasks
        this breakupLongTasks();
        
        // Use web workers for heavy computations
        this.setupWebWorkers();
        
        // Optimize event listeners
        this.optimizeEventListeners();
        
        // Minimize JavaScript execution time
        this.minimizeJSExecution();
    }

    // CLS (Cumulative Layout Shift) Optimization
    optimizeCLS() {
        // Reserve space for images and ads
        this.reserveSpaceForElements();
        
        // Avoid inserting content above existing content
        this.avoidContentInsertion();
        
        // Ensure fonts are loaded
        this.optimizeFontLoading();
        
        // Use transform animations instead of layout-triggering properties
        this.useTransformAnimations();
    }

    preloadHeroImages() {
        const heroImages = document.querySelectorAll('.hero img, .product-image');
        heroImages.forEach(img => {
            if (img.src && !img.complete) {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = img.src;
                document.head.appendChild(link);
            }
        });
    }

    preloadCriticalCSS() {
        const criticalCSS = [
            '/assets/css/critical.css'
        ];

        criticalCSS.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
            link.onload = function() {
                this.onload = null;
                this.rel = 'stylesheet';
            };
            document.head.appendChild(link);
        });
    }

    minimizeRenderBlocking() {
        // Mark non-critical CSS as non-blocking
        const nonCriticalCSS = document.querySelectorAll('link[rel="stylesheet"]:not([data-critical])');
        nonCriticalCSS.forEach(link => {
            link.media = 'print';
            link.onload = function() {
                this.media = 'all';
            };
        });

        // Defer non-critical JavaScript
        const scripts = document.querySelectorAll('script[src]:not([data-critical])');
        scripts.forEach(script => {
            script.defer = true;
        });
    }

    reserveSpaceForElements() {
        // Reserve space for images
        document.querySelectorAll('img').forEach(img => {
            if (img.naturalWidth && img.naturalHeight) {
                const aspectRatio = (img.naturalHeight / img.naturalWidth) * 100;
                img.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
                
                // Add wrapper with reserved space
                if (!img.parentElement.classList.contains('image-wrapper')) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'image-wrapper';
                    wrapper.style.paddingBottom = `${aspectRatio}%`;
                    wrapper.style.position = 'relative';
                    wrapper.style.height = 0;
                    
                    img.parentNode.insertBefore(wrapper, img);
                    wrapper.appendChild(img);
                    
                    img.style.position = 'absolute';
                    img.style.top = '0';
                    img.style.left = '0';
                    img.style.width = '100%';
                    img.style.height = '100%';
                }
            }
        });

        // Reserve space for iframes and embeds
        document.querySelectorAll('iframe, embed').forEach(element => {
            if (!element.style.aspectRatio && element.width && element.height) {
                element.style.aspectRatio = `${element.width} / ${element.height}`;
            }
        });
    }

    avoidContentInsertion() {
        // Use skeleton loaders for dynamic content
        this.setupSkeletonLoaders();
        
        // Avoid inserting ads above the fold
        this.optimizeAdPlacement();
    }

    setupSkeletonLoaders() {
        const productGrid = document.getElementById('products-grid');
        if (productGrid && productGrid.children.length === 0) {
            // Show skeleton loaders while products load
            productGrid.innerHTML = Array(6).fill('').map(() => `
                <div class="bg-white rounded-lg overflow-hidden shadow-lg">
                    <div class="animate-pulse">
                        <div class="h-80 bg-gray-300"></div>
                        <div class="p-6">
                            <div class="h-6 bg-gray-300 rounded mb-2"></div>
                            <div class="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                            <div class="h-8 bg-gray-300 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    optimizeAdPlacement() {
        // Ensure ads don't cause layout shift
        document.querySelectorAll('.ad-container').forEach(ad => {
            if (!ad.style.minHeight) {
                ad.style.minHeight = '250px';
                ad.style.backgroundColor = '#f0f0f0';
            }
        });
    }

    optimizeFontLoading() {
        // Preload critical fonts
        const criticalFonts = [
            'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap',
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap'
        ];

        criticalFonts.forEach(fontUrl => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = fontUrl;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });

        // Add font-display: swap to prevent flash of invisible text
        const style = document.createElement('style');
        style.textContent = `
            @font-face {
                font-display: swap;
            }
        `;
        document.head.appendChild(style);
    }

    useTransformAnimations() {
        // Replace layout-triggering animations with transform-based ones
        const animatedElements = document.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(element => {
            if (element.style.left || element.style.top || element.style.width || element.style.height) {
                element.style.transform = 'translateZ(0)';
                element.style.willChange = 'transform';
            }
        });
    }

    breakupLongTasks() {
        // Use requestIdleCallback for non-critical work
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                this.performNonCriticalTasks();
            });
        } else {
            // Fallback for browsers without requestIdleCallback
            setTimeout(() => {
                this.performNonCriticalTasks();
            }, 100);
        }

        // Use setTimeout to break up long-running scripts
        this.chunkLargeOperations();
    }

    performNonCriticalTasks() {
        // Analytics initialization
        this.initializeAnalytics();
        
        // Social media widgets
        this.loadSocialWidgets();
        
        // Chat widgets
        this.loadChatWidget();
        
        // Newsletter signup forms
        this.initializeNewsletter();
    }

    chunkLargeOperations() {
        // Break up large DOM manipulations
        const largeLists = document.querySelectorAll('[data-large-list]');
        largeLists.forEach(list => {
            const items = Array.from(list.children);
            const chunkSize = 10;
            
            let index = 0;
            function processChunk() {
                const endIndex = Math.min(index + chunkSize, items.length);
                
                for (let i = index; i < endIndex; i++) {
                    // Process item
                    items[i].classList.add('processed');
                }
                
                index = endIndex;
                if (index < items.length) {
                    setTimeout(processChunk, 0);
                }
            }
            
            processChunk();
        });
    }

    setupWebWorkers() {
        // Check for Web Worker support
        if (typeof Worker !== 'undefined') {
            // Create worker for heavy computations
            this.createComputationWorker();
        }
    }

    createComputationWorker() {
        const workerCode = `
            self.addEventListener('message', function(e) {
                const { type, data } = e.data;
                
                switch (type) {
                    case 'calculatePrice':
                        // Complex price calculations
                        const result = performPriceCalculation(data);
                        self.postMessage({ type: 'priceResult', result });
                        break;
                        
                    case 'filterProducts':
                        // Heavy filtering operations
                        const filtered = filterProducts(data.products, data.filters);
                        self.postMessage({ type: 'filterResult', filtered });
                        break;
                }
            });
            
            function performPriceCalculation(data) {
                // Complex pricing logic
                return data.basePrice * data.multiplier + data.adjustment;
            }
            
            function filterProducts(products, filters) {
                return products.filter(product => {
                    return Object.keys(filters).every(key => {
                        return filters[key] === '' || product[key] === filters[key];
                    });
                });
            }
        `;

        const blob = new Blob([workerCode], { type: 'application/javascript' });
        const worker = new Worker(URL.createObjectURL(blob));
        
        // Store worker reference
        this.computationWorker = worker;
        
        worker.addEventListener('message', (e) => {
            this.handleWorkerMessage(e.data);
        });
    }

    handleWorkerMessage(data) {
        switch (data.type) {
            case 'priceResult':
                this.updatePriceDisplay(data.result);
                break;
            case 'filterResult':
                this.updateFilteredProducts(data.filtered);
                break;
        }
    }

    optimizeEventListeners() {
        // Use passive event listeners where appropriate
        const passiveEvents = ['scroll', 'touchstart', 'touchmove', 'wheel', 'mousewheel'];
        
        passiveEvents.forEach(eventType => {
            const elements = document.querySelectorAll(`[data-${eventType}]`);
            elements.forEach(element => {
                element.addEventListener(eventType, (e) => {
                    // Handle event
                }, { passive: true });
            });
        });

        // Debounce resize events
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        }, { passive: true });
    }

    minimizeJSExecution() {
        // Use tree shaking
        this.removeUnusedCode();
        
        // Code splitting
        this.implementCodeSplitting();
        
        // Minify and compress
        this.optimizeJavaScript();
    }

    removeUnusedCode() {
        // Remove unused CSS and JS
        if ('IntersectionObserver' in window) {
            // Remove polyfills if not needed
            const polyfills = document.querySelectorAll('script[src*="polyfill"]');
            polyfills.forEach(polyfill => {
                if (!polyfill.dataset.keep) {
                    polyfill.remove();
                }
            });
        }
    }

    implementCodeSplitting() {
        // Dynamically load non-critical modules
        const lazyLoadModule = (modulePath) => {
            return import(modulePath);
        };

        // Load modules when needed
        const productModal = document.getElementById('product-modal');
        if (productModal) {
            productModal.addEventListener('click', () => {
                lazyLoadModule('./components/ProductModal.js')
                    .then(module => {
                        new module.ProductModal();
                    })
                    .catch(error => {
                        console.error('Failed to load ProductModal:', error);
                    });
            }, { once: true });
        }
    }

    optimizeJavaScript() {
        // Add defer to non-critical scripts
        const scripts = document.querySelectorAll('script[src]:not([defer]):not([async]):not([data-critical])');
        scripts.forEach(script => {
            script.defer = true;
        });
    }

    setupResourceOptimization() {
        this.optimizeImages();
        this.optimizeFonts();
        this.optimizeNetworkRequests();
    }

    optimizeImages() {
        // Convert images to WebP if browser supports it
        if (this.supportsWebP()) {
            this.convertToWebP();
        }

        // Implement responsive images
        this.setupResponsiveImages();

        // Add image lazy loading
        this.setupImageLazyLoading();
    }

    supportsWebP() {
        return document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    convertToWebP() {
        const images = document.querySelectorAll('img[src$=".jpg"], img[src$=".png"]');
        images.forEach(img => {
            const webpSrc = img.src.replace(/\.(jpg|png)$/, '.webp');
            
            // Create a new image to test if WebP version exists
            const testImg = new Image();
            testImg.onload = () => {
                img.src = webpSrc;
            };
            testImg.src = webpSrc;
        });
    }

    setupResponsiveImages() {
        const images = document.querySelectorAll('img[data-sizes]');
        images.forEach(img => {
            const sizes = img.dataset.sizes.split(',');
            let srcset = '';
            
            sizes.forEach((size, index) => {
                const [width, url] = size.split(':');
                srcset += `${url} ${width}w`;
                if (index < sizes.length - 1) {
                    srcset += ', ';
                }
            });
            
            img.srcset = srcset;
        });
    }

    setupImageLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.onload = () => {
                                img.classList.add('loaded');
                            };
                        }
                        
                        if (img.dataset.srcset) {
                            img.srcset = img.dataset.srcset;
                        }
                        
                        imageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px'
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    optimizeFonts() {
        // Use font-display: swap
        this.addFontDisplaySwap();
        
        // Preload critical fonts
        this.preloadCriticalFonts();
        
        // Subset fonts to reduce size
        this.subsetFonts();
    }

    addFontDisplaySwap() {
        const existingStyle = document.querySelector('style[data-font-display]');
        if (!existingStyle) {
            const style = document.createElement('style');
            style.setAttribute('data-font-display', 'true');
            style.textContent = `
                @font-face {
                    font-family: 'Inter';
                    font-display: swap;
                }
                @font-face {
                    font-family: 'Playfair Display';
                    font-display: swap;
                }
            `;
            document.head.appendChild(style);
        }
    }

    preloadCriticalFonts() {
        const criticalFonts = [
            'Inter:wght@400;500;600',
            'Playfair+Display:wght@400;700'
        ];

        criticalFonts.forEach(font => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'font';
            link.type = 'font/woff2';
            link.href = `https://fonts.gstatic.com/s/${font}/v1/latin.woff2`;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    subsetFonts() {
        // Only load character sets we actually use
        const characterSubset = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
        
        const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
        fontLinks.forEach(link => {
            if (!link.href.includes('subset=')) {
                link.href += `&subset=${characterSubset}`;
            }
        });
    }

    optimizeNetworkRequests() {
        // Implement resource hints
        this.addResourceHints();
        
        // Minimize HTTP requests
        this.minimizeRequests();
        
        // Use HTTP/2 push where appropriate
        this.setupHttp2Push();
    }

    addResourceHints() {
        // DNS prefetch
        const domains = [
            'https://www.google-analytics.com',
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com',
            'https://images.unsplash.com'
        ];

        domains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = domain;
            document.head.appendChild(link);
        });

        // Preconnect for critical domains
        const criticalDomains = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com'
        ];

        criticalDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = domain;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    minimizeRequests() {
        // Combine CSS files
        this.combineCSS();
        
        // Combine JS files
        this.combineJavaScript();
        
        // Use image sprites for small icons
        this.createImageSprites();
    }

    combineCSS() {
        // In production, this would be handled by a build tool
        // For now, we'll just mark files for combination
        const cssFiles = document.querySelectorAll('link[rel="stylesheet"]');
        cssFiles.forEach(link => {
            link.setAttribute('data-combine', 'true');
        });
    }

    combineJavaScript() {
        // Mark JavaScript files for combination
        const jsFiles = document.querySelectorAll('script[src]:not([data-combine])');
        jsFiles.forEach(script => {
            script.setAttribute('data-combine', 'true');
        });
    }

    createImageSprites() {
        // Create sprite for small icons
        const spriteContainer = document.createElement('div');
        spriteContainer.style.display = 'none';
        spriteContainer.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <!-- Icon definitions would go here -->
                </defs>
            </svg>
        `;
        document.body.appendChild(spriteContainer);
    }

    setupHttp2Push() {
        // Add Link headers for HTTP/2 push
        const pushResources = [
            '/assets/css/critical.css',
            '/assets/js/main.js'
        ];

        pushResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = resource.endsWith('.css') ? 'style' : 'script';
            document.head.appendChild(link);
        });
    }

    initializeAnalytics() {
        // Google Analytics setup
        if (typeof gtag !== 'undefined') {
            gtag('config', 'GA_MEASUREMENT_ID', {
                page_location: window.location.href,
                page_title: document.title
            });
        }

        // Track performance metrics
        this.trackPerformanceMetrics();
    }

    trackPerformanceMetrics() {
        if ('performance' in window) {
            // Track page load time
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                    console.log('Page load time:', loadTime);
                    
                    // Send to analytics
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'page_load_time', {
                            value: loadTime
                        });
                    }
                }, 0);
            });

            // Track Core Web Vitals
            this.trackCoreWebVitals();
        }
    }

    trackCoreWebVitals() {
        // LCP tracking
        if ('PerformanceObserver' in window) {
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.metrics.lcp = lastEntry.startTime;
                
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'LCP', {
                        value: Math.round(this.metrics.lcp)
                    });
                }
            });

            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // FID tracking
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.name === 'first-input') {
                        this.metrics.fid = entry.processingStart - entry.startTime;
                        
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'FID', {
                                value: Math.round(this.metrics.fid)
                            });
                        }
                    }
                });
            });

            fidObserver.observe({ entryTypes: ['first-input'] });

            // CLS tracking
            let clsValue = 0;
            const clsObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                
                this.metrics.cls = clsValue;
                
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'CLS', {
                        value: Math.round(clsValue * 1000)
                    });
                }
            });

            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }
    }

    loadSocialWidgets() {
        // Lazy load social media widgets
        const socialButtons = document.querySelectorAll('.social-share');
        if (socialButtons.length > 0) {
            setTimeout(() => {
                this.initializeSocialWidgets();
            }, 2000);
        }
    }

    initializeSocialWidgets() {
        // Facebook SDK
        if (document.querySelector('.facebook-share')) {
            const fbScript = document.createElement('script');
            fbScript.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v12.0';
            fbScript.async = true;
            fbScript.defer = true;
            document.body.appendChild(fbScript);
        }

        // Twitter SDK
        if (document.querySelector('.twitter-share')) {
            const twitterScript = document.createElement('script');
            twitterScript.src = 'https://platform.twitter.com/widgets.js';
            twitterScript.async = true;
            document.body.appendChild(twitterScript);
        }
    }

    loadChatWidget() {
        // Lazy load customer chat
        const chatButton = document.querySelector('.chat-button');
        if (chatButton) {
            chatButton.addEventListener('click', () => {
                this.loadCustomerChat();
            }, { once: true });
        }
    }

    loadCustomerChat() {
        // Load chat widget script
        const chatScript = document.createElement('script');
        chatScript.src = 'https://cdn.jsdelivr.net/npm/your-chat-widget@latest/chat.js';
        chatScript.async = true;
        document.body.appendChild(chatScript);
    }

    initializeNewsletter() {
        const newsletterForm = document.querySelector('#newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSignup(newsletterForm);
            });
        }
    }

    handleNewsletterSignup(form) {
        const email = form.querySelector('input[type="email"]').value;
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = 'Subscribed!';
            submitBtn.classList.add('bg-green-600');
            form.reset();

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('bg-green-600');
            }, 3000);
        }, 1500);
    }

    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('Service Worker registered:', registration);
                })
                .catch((error) => {
                    console.log('Service Worker registration failed:', error);
                });
        }
    }

    preloadCriticalResources() {
        // Preload critical JavaScript files
        const criticalJS = [
            '/assets/js/main.js'
        ];

        criticalJS.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'script';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    handleResize() {
        // Handle responsive design changes
        this.updateLayout();
        this.adjustImageSizes();
    }

    updateLayout() {
        const width = window.innerWidth;
        
        // Update grid layouts
        const productGrid = document.getElementById('products-grid');
        if (productGrid) {
            if (width < 768) {
                productGrid.className = 'grid grid-cols-1 gap-4';
            } else if (width < 1024) {
                productGrid.className = 'grid grid-cols-2 gap-6';
            } else {
                productGrid.className = 'grid grid-cols-3 gap-8';
            }
        }
    }

    adjustImageSizes() {
        const images = document.querySelectorAll('img[data-responsive]');
        images.forEach(img => {
            const newSrc = this.getResponsiveImageSrc(img);
            if (newSrc !== img.src) {
                img.src = newSrc;
            }
        });
    }

    getResponsiveImageSrc(img) {
        const width = window.innerWidth;
        const baseUrl = img.dataset.baseUrl || img.src.split('?')[0];
        
        if (width <= 768) {
            return `${baseUrl}?w=400&q=80`;
        } else if (width <= 1024) {
            return `${baseUrl}?w=800&q=85`;
        } else {
            return `${baseUrl}?w=1200&q=90`;
        }
    }

    updatePriceDisplay(result) {
        const priceElements = document.querySelectorAll('.dynamic-price');
        priceElements.forEach(element => {
            element.textContent = formatCurrency(result);
        });
    }

    updateFilteredProducts(filtered) {
        if (window.store) {
            window.store.renderFilteredProducts(filtered);
        }
    }

    // Public API
    getMetrics() {
        return { ...this.metrics };
    }

    optimize() {
        this.optimizeCoreWebVitals();
    }

    cleanup() {
        if (this.computationWorker) {
            this.computationWorker.terminate();
        }
    }
}

// Utility function for currency formatting
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Initialize performance optimizer
document.addEventListener('DOMContentLoaded', () => {
    window.performanceOptimizer = new PerformanceOptimizer();
    window.formatCurrency = formatCurrency;
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}