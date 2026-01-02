# AGENTS.md - Artisan Jewel Store

Guidelines for agentic coding agents working on this premium jewellery e-commerce project.

## Project Overview
- **Type**: Premium E-commerce Platform (HTML/Tailwind/JavaScript)
- **Architecture**: Component-based, modular JavaScript, no bundler
- **Performance**: Core Web Vitals in green zone, mobile-first responsive design
- **SEO**: High-end e-commerce with rich snippets and structured data

## Development Commands

### Local Development
```bash
npm run dev              # If using live-server
npx live-server          # Alternative live server
npx http-server . -p 8080  # Basic HTTP server
```

### Code Quality & Testing
```bash
npx eslint assets/js/**/*.js --fix        # JavaScript linting
npx html-validator index.html              # HTML validation
npx stylelint "**/*.css"                   # CSS/Tailwind linting
npx prettier --write "**/*.{html,js,json,css,md}"  # Format code
npx pa11y index.html --reporter html      # Accessibility check

npm test                                    # Run all tests
npm test -- test/product.test.js           # Run specific test file
npm test -- --testNamePattern="ProductCard"  # Run single test
npm run lighthouse                          # Chrome Lighthouse audit
npm run performance                         # Core Web Vitals check
```

## File Structure
```
/
├── index.html                    # Main entry point with meta tags and structured data
├── assets/js/
│   ├── main.js                   # Core application logic
│   ├── performance.js            # SEO & performance optimization
│   └── components/               # Reusable component modules
│       ├── ProductCard.js
│       ├── CartModal.js
│       └── SearchFilter.js
├── assets/css/
│   ├── critical.css              # Above-the-fold CSS
│   └── components.css           # Custom component styles
└── sw.js                        # Service Worker for offline/caching
```

## Code Style Guidelines

### HTML Standards
- Use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`)
- Include proper meta tags: charset, viewport, description (150-160 chars), robots
- Add structured data (JSON-LD) for products and e-commerce
- Use `aria-label` for accessibility

### Tailwind CSS Conventions
- Mobile-first responsive design with Tailwind breakpoints
- Use custom color palette: `--jewel-gold`, `--jewel-charcoal`, `--jewel-slate`
- Create component classes with `@apply` for consistent styling
- All utility classes first, custom CSS only when necessary

### JavaScript Architecture
- Use ES6+ classes with component-based architecture
- Event delegation for dynamic content handling
- Debounce user inputs (300ms default)
- Async/await for API calls with proper error handling
- Performance optimizations: lazy loading, passive listeners, requestIdleCallback

### Import & Module Patterns
```javascript
// CDN Libraries via script tags (FontAwesome, Tailwind, GSAP)
// Local ES6 module imports
import { ProductCard } from './components/ProductCard.js';
import { debounce, throttle } from './utils/helpers.js';
```

## Naming Conventions
- **Files**: kebab-case (`product-card.js`, `hero-section.html`)
- **Classes**: PascalCase (`ProductCard`, `SearchFilter`, `CartModal`)
- **Functions/Variables**: camelCase (`handleAddToCart`, `productData`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_PRODUCTS_PER_PAGE`)
- **CSS Classes**: kebab-case for custom classes, Tailwind utilities for styling
- **HTML IDs**: kebab-case (`product-search`, `mobile-menu-btn`)
- **Data Attributes**: kebab-case (`data-product-id`, `data-category`)

## Error Handling & User Experience
```javascript
// Async Operation Pattern
async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Call Failed:', error);
    showNotification(error.userMessage || 'Something went wrong. Please try again.', 'error');
    trackError('api_failure', { url: error.url, message: error.message });
    return fallbackData || [];
  }
}

// Validation Pattern
function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    throw new Error('Email is required');
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address');
  }
  
  return true;
}

// Graceful Degradation
function initializeAnimations() {
  try {
    if (window.gsap) {
      gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1 });
    } else {
      document.querySelector('.hero-title').classList.add('animate-fade-in');
    }
  } catch (error) {
    console.warn('Animations failed to load:', error);
    // Continue without animations
  }
}
```

## Component Architecture
```javascript
// Reusable Component Template
class Component {
  constructor(element, options = {}) {
    this.element = element;
    this.options = { ...this.defaultOptions, ...options };
    this.state = {};
    this.isInitialized = false;
  }

  init() {
    this.render();
    this.bindEvents();
    this.isInitialized = true;
  }

  render() {
    throw new Error('render() must be implemented by subclass');
  }

  bindEvents() {
    this.element.addEventListener('click', this.handleClick.bind(this));
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.render();
  }

  handleClick(e) {
    if (e.target.matches(this.options.triggerSelector)) {
      this.onTrigger(e.target);
    }
  }

  destroy() {
    this.element.removeEventListener('click', this.handleClick.bind(this));
    this.isInitialized = false;
  }
}

// Product Card Example
class ProductCard extends Component {
  defaultOptions = {
    triggerSelector: '.add-to-cart',
    imageLazy: true,
    enableHover: true
  };

  render() {
    this.element.innerHTML = `
      <article class="product-card" data-product-id="${this.state.product.id}">
        <img src="${this.state.product.image}" alt="${this.state.product.name}" 
             loading="${this.options.imageLazy ? 'lazy' : 'eager'}" 
             class="product-image w-full h-64 object-cover">
        <div class="product-details p-4">
          <h3 class="product-name">${this.state.product.name}</h3>
          <span class="product-price">${formatCurrency(this.state.product.price)}</span>
          <button class="add-to-cart btn-primary">Add to Cart</button>
        </div>
      </article>
    `;
  }

  onTrigger(button) {
    const productId = this.state.product.id;
    this.addToCart(productId);
  }

  addToCart(productId) {
    try {
      if (!this.state.product.inStock) {
        throw new Error('Product is out of stock');
      }
      
      window.store.addToCart(productId);
      showNotification(`${this.state.product.name} added to cart!`, 'success');
      trackEvent('add_to_cart', { product_id: productId });
    } catch (error) {
      showNotification(error.message, 'error');
      trackError('add_to_cart_failed', error.message);
    }
  }
}
```

## Performance & SEO Requirements

### Core Web Vitals Optimization
```javascript
// LCP (Largest Contentful Paint)
function optimizeLCP() {
  preloadHeroImages();
  preloadCriticalCSS();
  
  document.querySelectorAll('img').forEach(img => {
    img.loading = 'lazy';
    img.decoding = 'async';
    img.sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';
  });
}

// FID (First Input Delay)
function optimizeFID() {
  document.addEventListener('input', debounce(handleInput, 300));
  document.addEventListener('scroll', handleScroll, { passive: true });
  requestIdleCallback(() => {
    // Non-critical work
  });
}

// CLS (Cumulative Layout Shift)
function optimizeCLS() {
  document.querySelectorAll('img').forEach(img => {
    const aspectRatio = img.naturalWidth / img.naturalHeight;
    img.style.aspectRatio = aspectRatio;
    img.style.height = 'auto';
  });
  preloadFonts();
}
```

## Git Workflow & Conventions
```bash
# Branch Strategy
git checkout -b feature/new-feature    # Feature development
git checkout -b fix/issue-123     # Bug fixes
git checkout -b hotfix/critical     # Production hotfixes

# Commit Message Format
feat(products): add product filtering by price and category
fix(mobile): hamburger menu not working on iOS
docs(readme): update installation instructions
test(cart): add unit tests for add to cart functionality
refactor(search): debounce search input to improve performance
chore(deps): update Tailwind CSS to latest version
perf(images): implement WebP optimization
```