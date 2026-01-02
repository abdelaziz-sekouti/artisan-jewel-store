// Search Filter Component
class SearchFilter {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            enableDebounce: true,
            debounceTime: 300,
            enableFilters: true,
            onSearch: null,
            onFilterChange: null,
            ...options
        };
        
        this.filters = {
            search: '',
            category: '',
            price: '',
            sort: 'featured'
        };
        
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = `
            <div class="space-y-6">
                <!-- Search Input -->
                <div class="relative">
                    <input type="text" 
                           id="product-search-input" 
                           placeholder="Search for exquisite jewellery..." 
                           class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jewel-gold"
                           value="${this.filters.search}">
                    <i class="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    ${this.filters.search ? `
                        <button class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-jewel-gold" 
                                id="clear-search" 
                                aria-label="Clear search">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                </div>
                
                ${this.options.enableFilters ? `
                    <!-- Filter Options -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <!-- Category Filter -->
                        <div>
                            <label for="category-filter" class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-filter mr-2"></i>Category
                            </label>
                            <select id="category-filter" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jewel-gold">
                                <option value="">All Categories</option>
                                <option value="Necklaces" ${this.filters.category === 'Necklaces' ? 'selected' : ''}>Necklaces</option>
                                <option value="Rings" ${this.filters.category === 'Rings' ? 'selected' : ''}>Rings</option>
                                <option value="Bracelets" ${this.filters.category === 'Bracelets' ? 'selected' : ''}>Bracelets</option>
                                <option value="Earrings" ${this.filters.category === 'Earrings' ? 'selected' : ''}>Earrings</option>
                                <option value="Brooches" ${this.filters.category === 'Brooches' ? 'selected' : ''}>Brooches</option>
                                <option value="Anklets" ${this.filters.category === 'Anklets' ? 'selected' : ''}>Anklets</option>
                            </select>
                        </div>
                        
                        <!-- Price Filter -->
                        <div>
                            <label for="price-filter" class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-dollar-sign mr-2"></i>Price Range
                            </label>
                            <select id="price-filter" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jewel-gold">
                                <option value="">All Prices</option>
                                <option value="0-1000" ${this.filters.price === '0-1000' ? 'selected' : ''}>Under $1,000</option>
                                <option value="1000-2000" ${this.filters.price === '1000-2000' ? 'selected' : ''}>$1,000 - $2,000</option>
                                <option value="2000-3000" ${this.filters.price === '2000-3000' ? 'selected' : ''}>$2,000 - $3,000</option>
                                <option value="3000+" ${this.filters.price === '3000+' ? 'selected' : ''}>$3,000+</option>
                            </select>
                        </div>
                        
                        <!-- Sort Options -->
                        <div>
                            <label for="sort-products" class="block text-sm font-medium text-gray-700 mb-2">
                                <i class="fas fa-sort mr-2"></i>Sort By
                            </label>
                            <select id="sort-products" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jewel-gold">
                                <option value="featured" ${this.filters.sort === 'featured' ? 'selected' : ''}>Featured</option>
                                <option value="price-low" ${this.filters.sort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                                <option value="price-high" ${this.filters.sort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                                <option value="name" ${this.filters.sort === 'name' ? 'selected' : ''}>Name: A-Z</option>
                                <option value="rating" ${this.filters.sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
                            </select>
                        </div>
                    </div>
                    
                    <!-- View Mode Toggle -->
                    <div class="flex items-center space-x-4 mt-4">
                        <span class="text-sm font-medium text-gray-700">View:</span>
                        <div class="flex border border-gray-300 rounded-lg">
                            <button id="grid-view" class="px-3 py-2 ${this.viewMode === 'grid' ? 'bg-jewel-gold text-white' : 'bg-white text-gray-600'} rounded-l-lg hover:bg-gray-100" data-view="grid">
                                <i class="fas fa-th"></i>
                            </button>
                            <button id="list-view" class="px-3 py-2 ${this.viewMode === 'list' ? 'bg-jewel-gold text-white' : 'bg-white text-gray-600'} rounded-r-lg hover:bg-gray-100" data-view="list">
                                <i class="fas fa-list"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Active Filters Display -->
                    <div id="active-filters" class="flex flex-wrap gap-2 mt-4"></div>
                ` : ''}
            </div>
        `;

        this.updateActiveFilters();
    }

    bindEvents() {
        // Search input
        const searchInput = this.container.querySelector('#product-search-input');
        if (searchInput) {
            const searchHandler = this.options.enableDebounce ? 
                this.debounce(this.handleSearch.bind(this), this.options.debounceTime) : 
                this.handleSearch.bind(this);
            
            searchInput.addEventListener('input', searchHandler);
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch(e);
                }
            });
        }

        // Clear search
        const clearSearchBtn = this.container.querySelector('#clear-search');
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.clearSearch();
            });
        }

        if (this.options.enableFilters) {
            // Category filter
            const categoryFilter = this.container.querySelector('#category-filter');
            if (categoryFilter) {
                categoryFilter.addEventListener('change', (e) => {
                    this.handleFilterChange('category', e.target.value);
                });
            }

            // Price filter
            const priceFilter = this.container.querySelector('#price-filter');
            if (priceFilter) {
                priceFilter.addEventListener('change', (e) => {
                    this.handleFilterChange('price', e.target.value);
                });
            }

            // Sort
            const sortFilter = this.container.querySelector('#sort-products');
            if (sortFilter) {
                sortFilter.addEventListener('change', (e) => {
                    this.handleFilterChange('sort', e.target.value);
                });
            }

            // View mode
            const gridViewBtn = this.container.querySelector('#grid-view');
            const listViewBtn = this.container.querySelector('#list-view');
            
            if (gridViewBtn) {
                gridViewBtn.addEventListener('click', () => {
                    this.handleViewModeChange('grid');
                });
            }
            
            if (listViewBtn) {
                listViewBtn.addEventListener('click', () => {
                    this.handleViewModeChange('list');
                });
            }
        }
    }

    handleSearch(e) {
        const searchValue = e.target.value.trim();
        this.filters.search = searchValue;
        this.updateClearButton();
        
        // Callback
        if (this.options.onSearch) {
            this.options.onSearch(this.filters);
        }
        
        if (this.options.onFilterChange) {
            this.options.onFilterChange(this.filters);
        }
    }

    handleFilterChange(filterType, value) {
        this.filters[filterType] = value;
        
        // Update active filters display
        this.updateActiveFilters();
        
        // Callback
        if (this.options.onFilterChange) {
            this.options.onFilterChange(this.filters);
        }
    }

    handleViewModeChange(viewMode) {
        this.viewMode = viewMode;
        
        // Update button states
        const gridViewBtn = this.container.querySelector('#grid-view');
        const listViewBtn = this.container.querySelector('#list-view');
        
        if (gridViewBtn) {
            if (viewMode === 'grid') {
                gridViewBtn.classList.add('bg-jewel-gold', 'text-white');
                gridViewBtn.classList.remove('bg-white', 'text-gray-600');
            } else {
                gridViewBtn.classList.remove('bg-jewel-gold', 'text-white');
                gridViewBtn.classList.add('bg-white', 'text-gray-600');
            }
        }
        
        if (listViewBtn) {
            if (viewMode === 'list') {
                listViewBtn.classList.add('bg-jewel-gold', 'text-white');
                listViewBtn.classList.remove('bg-white', 'text-gray-600');
            } else {
                listViewBtn.classList.remove('bg-jewel-gold', 'text-white');
                listViewBtn.classList.add('bg-white', 'text-gray-600');
            }
        }
        
        // Callback
        if (this.options.onFilterChange) {
            this.options.onFilterChange(this.filters);
        }
    }

    clearSearch() {
        const searchInput = this.container.querySelector('#product-search-input');
        if (searchInput) {
            searchInput.value = '';
            this.filters.search = '';
            this.updateClearButton();
            
            // Callback
            if (this.options.onFilterChange) {
                this.options.onFilterChange(this.filters);
            }
        }
    }

    updateClearButton() {
        const clearBtn = this.container.querySelector('#clear-search');
        if (clearBtn) {
            if (this.filters.search) {
                clearBtn.style.display = 'block';
            } else {
                clearBtn.style.display = 'none';
            }
        }
    }

    updateActiveFilters() {
        const activeFiltersContainer = this.container.querySelector('#active-filters');
        if (!activeFiltersContainer) return;

        const filters = [];
        
        if (this.filters.search) {
            filters.push(`<span class="bg-gray-100 px-3 py-1 rounded-full text-sm">Search: ${this.filters.search}</span>`);
        }
        
        if (this.filters.category) {
            filters.push(`<span class="bg-gray-100 px-3 py-1 rounded-full text-sm">Category: ${this.filters.category}</span>`);
        }
        
        if (this.filters.price) {
            const priceText = this.filters.price.replace('-', ' - ').replace('+', '+');
            filters.push(`<span class="bg-gray-100 px-3 py-1 rounded-full text-sm">Price: $${priceText}</span>`);
        }

        activeFiltersContainer.innerHTML = filters.join('');
    }

    getFilters() {
        return { ...this.filters };
    }

    setFilters(newFilters) {
        this.filters = { ...this.filters, ...newFilters };
        this.render();
        this.bindEvents();
    }

    resetFilters() {
        this.filters = {
            search: '',
            category: '',
            price: '',
            sort: 'featured'
        };
        this.render();
        this.bindEvents();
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

    destroy() {
        const searchInput = this.container.querySelector('#product-search-input');
        const clearBtn = this.container.querySelector('#clear-search');
        const categoryFilter = this.container.querySelector('#category-filter');
        const priceFilter = this.container.querySelector('#price-filter');
        const sortFilter = this.container.querySelector('#sort-products');
        const gridViewBtn = this.container.querySelector('#grid-view');
        const listViewBtn = this.container.querySelector('#list-view');

        if (searchInput) {
            searchInput.removeEventListener('input', this.handleSearch);
        }
        if (clearBtn) {
            clearBtn.removeEventListener('click', this.clearSearch);
        }
        if (categoryFilter) {
            categoryFilter.removeEventListener('change', this.handleFilterChange);
        }
        if (priceFilter) {
            priceFilter.removeEventListener('change', this.handleFilterChange);
        }
        if (sortFilter) {
            sortFilter.removeEventListener('change', this.handleFilterChange);
        }
        if (gridViewBtn) {
            gridViewBtn.removeEventListener('click', this.handleViewModeChange);
        }
        if (listViewBtn) {
            listViewBtn.removeEventListener('click', this.handleViewModeChange);
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SearchFilter;
}