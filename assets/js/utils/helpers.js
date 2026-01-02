// Utility Helper Functions
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

export const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Formatters
export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

export const formatRating = (rating, maxRating = 5) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = maxRating - Math.ceil(rating);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-yellow-400"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-yellow-400"></i>';
    }
    
    return stars;
};

export const formatDate = (date, options = {}) => {
    const defaultOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(date);
};

export const formatRelativeTime = (date) => {
    const now = new Date();
    const diffInMs = now - new Date(date);
    const diffInSeconds = Math.floor(diffInMs / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) {
        return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else if (diffInHours > 0) {
        return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInMinutes > 0) {
        return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
};

// Validation utilities
export const validateEmail = (email) => {
    if (!email || typeof email !== 'string') {
        throw new Error('Email is required');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address');
    }
    
    return true;
};

export const validatePhone = (phone) => {
    if (!phone || typeof phone !== 'string') {
        throw new Error('Phone number is required');
    }
    
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        throw new Error('Please enter a valid phone number');
    }
    
    return true;
};

export const validateRequired = (value, fieldName) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        throw new Error(`${fieldName} is required`);
    }
    
    return true;
};

export const validateMinLength = (value, minLength, fieldName) => {
    if (!value || value.length < minLength) {
        throw new Error(`${fieldName} must be at least ${minLength} characters long`);
    }
    
    return true;
};

// String utilities
export const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

export const truncate = (text, length, suffix = '...') => {
    if (text.length <= length) {
        return text;
    }
    
    return text.substring(0, length - suffix.length) + suffix;
};

export const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const titleCase = (text) => {
    return text.replace(/\w\S*/g, (txt) => 
        txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
};

// Array utilities
export const unique = (array) => {
    return [...new Set(array)];
};

export const groupBy = (array, key) => {
    return array.reduce((groups, item) => {
        const group = item[key];
        groups[group] = groups[group] || [];
        groups[group].push(item);
        return groups;
    }, {});
};

export const sortBy = (array, key, direction = 'asc') => {
    return [...array].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        
        if (aVal < bVal) {
            return direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
            return direction === 'asc' ? 1 : -1;
        }
        return 0;
    });
};

export const chunk = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
};

// Object utilities
export const omit = (obj, keys) => {
    const result = { ...obj };
    keys.forEach(key => {
        delete result[key];
    });
    return result;
};

export const pick = (obj, keys) => {
    return keys.reduce((result, key) => {
        if (key in obj) {
            result[key] = obj[key];
        }
        return result;
    }, {});
};

export const isEmpty = (value) => {
    if (value == null) return true;
    if (Array.isArray(value) || typeof value === 'string') {
        return value.length === 0;
    }
    if (typeof value === 'object') {
        return Object.keys(value).length === 0;
    }
    return false;
};

// Number utilities
export const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
};

export const randomBetween = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const round = (value, precision = 0) => {
    const factor = Math.pow(10, precision);
    return Math.round(value * factor) / factor;
};

// Color utilities
export const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
};

export const rgbToHex = (r, g, b) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

export const getContrastRatio = (color1, color2) => {
    const getLuminance = (color) => {
        const rgb = typeof color === 'string' ? hexToRgb(color) : color;
        if (!rgb) return 0;
        
        const { r, g, b } = rgb;
        const [rs, gs, bs] = [r, g, b].map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };
    
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    
    return (brightest + 0.05) / (darkest + 0.05);
};

// Storage utilities
export const storage = {
    set: (key, value, isJSON = true) => {
        try {
            if (isJSON) {
                localStorage.setItem(key, JSON.stringify(value));
            } else {
                localStorage.setItem(key, value);
            }
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    },
    
    get: (key, isJSON = true) => {
        try {
            const value = localStorage.getItem(key);
            if (isJSON) {
                return value ? JSON.parse(value) : null;
            }
            return value;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },
    
    clear: () => {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }
};

// Cookie utilities
export const cookie = {
    set: (name, value, days = 7, path = '/') => {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = `expires=${date.toUTCString()}`;
        document.cookie = `${name}=${value};${expires};path=${path}`;
    },
    
    get: (name) => {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1, c.length);
            }
            if (c.indexOf(nameEQ) === 0) {
                return c.substring(nameEQ.length, c.length);
            }
        }
        return null;
    },
    
    remove: (name) => {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/`;
    }
};

// URL utilities
export const getUrlParameter = (name) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
};

export const setUrlParameter = (name, value) => {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.replaceState({}, '', url);
};

export const removeUrlParameter = (name) => {
    const url = new URL(window.location);
    url.searchParams.delete(name);
    window.history.replaceState({}, '', url);
};

// Device detection
export const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const isTablet = () => {
    return /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/i.test(navigator.userAgent);
};

export const isDesktop = () => {
    return !isMobile() && !isTablet();
};

// Browser detection
export const getBrowser = () => {
    const userAgent = navigator.userAgent;
    
    if (userAgent.indexOf("Firefox") > -1) {
        return "Firefox";
    } else if (userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) {
        return "Opera";
    } else if (userAgent.indexOf("Trident") > -1) {
        return "Internet Explorer";
    } else if (userAgent.indexOf("Edge") > -1) {
        return "Edge";
    } else if (userAgent.indexOf("Chrome") > -1) {
        return "Chrome";
    } else if (userAgent.indexOf("Safari") > -1) {
        return "Safari";
    } else {
        return "Unknown";
    }
};

// Feature detection
export const supportsTouch = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export const supportsWebP = () => {
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
};

export const supportsIntersectionObserver = () => {
    return 'IntersectionObserver' in window;
};

export const supportsServiceWorker = () => {
    return 'serviceWorker' in navigator;
};

// Performance utilities
export const measurePerformance = (name, fn) => {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    console.log(`${name} took ${end - start} milliseconds`);
    return result;
};

export const measureAsyncPerformance = async (name, fn) => {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    
    console.log(`${name} took ${end - start} milliseconds`);
    return result;
};

// DOM utilities
export const createElement = (tag, attributes = {}, children = []) => {
    const element = document.createElement(tag);
    
    Object.keys(attributes).forEach(key => {
        if (key === 'className') {
            element.className = attributes[key];
        } else if (key === 'innerHTML') {
            element.innerHTML = attributes[key];
        } else if (key === 'textContent') {
            element.textContent = attributes[key];
        } else if (key.startsWith('data-')) {
            element.setAttribute(key, attributes[key]);
        } else {
            element[key] = attributes[key];
        }
    });
    
    children.forEach(child => {
        if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
        } else {
            element.appendChild(child);
        }
    });
    
    return element;
};

export const addEventListeners = (element, events) => {
    Object.keys(events).forEach(event => {
        element.addEventListener(event, events[event]);
    });
};

export const removeEventListeners = (element, events) => {
    Object.keys(events).forEach(event => {
        element.removeEventListener(event, events[event]);
    });
};

// Notification utilities
export const showNotification = (message, type = 'info', duration = 3000) => {
    const notification = createElement('div', {
        className: `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 
            type === 'error' ? 'bg-red-500 text-white' : 
            type === 'warning' ? 'bg-yellow-500 text-white' : 
            'bg-blue-500 text-white'
        }`,
        innerHTML: `
            <div class="flex items-center space-x-2">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });
    
    // Remove after duration
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
};

// Analytics utilities
export const trackEvent = (eventName, parameters = {}) => {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, parameters);
    } else if (typeof ga !== 'undefined') {
        ga('send', 'event', eventName, parameters);
    } else {
        console.log('Track event:', eventName, parameters);
    }
};

export const trackPageView = (page = null) => {
    const pagePath = page || window.location.pathname;
    
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_path: pagePath
        });
    } else if (typeof ga !== 'undefined') {
        ga('send', 'pageview', pagePath);
    } else {
        console.log('Track page view:', pagePath);
    }
};

export const trackError = (error, context = {}) => {
    const errorInfo = {
        message: error.message || error,
        stack: error.stack,
        url: window.location.href,
        userAgent: navigator.userAgent,
        ...context
    };
    
    trackEvent('error', errorInfo);
    console.error('Tracked error:', errorInfo);
};

// Image utilities
export const getOptimalImageUrl = (baseUrl, width, height = null, quality = 80) => {
    if (!baseUrl) return '';
    
    const params = new URLSearchParams();
    params.set('w', width.toString());
    if (height) {
        params.set('h', height.toString());
    }
    params.set('q', quality.toString());
    params.set('auto', 'format');
    
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}${params.toString()}`;
};

export const preloadImage = (src) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
        img.onerror = reject;
    });
};

export const preloadImages = (urls) => {
    return Promise.all(urls.map(url => preloadImage(url)));
};

// Modal utilities
export const createModal = (content, options = {}) => {
    const {
        title = '',
        size = 'md',
        closable = true,
        backdrop = true
    } = options;
    
    const modal = createElement('div', {
        className: 'fixed inset-0 z-50 flex items-center justify-center p-4',
        innerHTML: `
            <div class="fixed inset-0 bg-black bg-opacity-50 ${backdrop ? '' : 'pointer-events-none'}"></div>
            <div class="bg-white rounded-lg max-w-${size === 'sm' ? 'sm' : size === 'lg' ? '4xl' : size === 'xl' ? '6xl' : '2xl'} w-full max-h-[90vh] overflow-hidden relative z-10">
                ${title ? `
                    <div class="flex justify-between items-center p-6 border-b">
                        <h2 class="text-xl font-semibold">${title}</h2>
                        ${closable ? '<button class="text-gray-500 hover:text-gray-700 modal-close"><i class="fas fa-times"></i></button>' : ''}
                    </div>
                ` : ''}
                <div class="${title ? 'p-6 overflow-y-auto max-h-[calc(90vh-80px)]' : 'p-6 overflow-y-auto max-h-[90vh]'}">
                    ${content}
                </div>
            </div>
        `
    });
    
    document.body.appendChild(modal);
    
    // Event listeners
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    if (closable) {
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        
        if (backdrop) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('bg-black')) {
                    closeModal();
                }
            });
        }
    }
    
    // Close on Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape' && closable) {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    
    document.addEventListener('keydown', handleEscape);
    
    return {
        element: modal,
        close: closeModal
    };
};

// Export everything for ES6 modules
export default {
    debounce,
    throttle,
    formatCurrency,
    formatRating,
    formatDate,
    formatRelativeTime,
    validateEmail,
    validatePhone,
    validateRequired,
    validateMinLength,
    slugify,
    truncate,
    capitalize,
    titleCase,
    unique,
    groupBy,
    sortBy,
    chunk,
    omit,
    pick,
    isEmpty,
    clamp,
    randomBetween,
    round,
    hexToRgb,
    rgbToHex,
    getContrastRatio,
    storage,
    cookie,
    getUrlParameter,
    setUrlParameter,
    removeUrlParameter,
    isMobile,
    isTablet,
    isDesktop,
    getBrowser,
    supportsTouch,
    supportsWebP,
    supportsIntersectionObserver,
    supportsServiceWorker,
    measurePerformance,
    measureAsyncPerformance,
    createElement,
    addEventListeners,
    removeEventListeners,
    showNotification,
    trackEvent,
    trackPageView,
    trackError,
    getOptimalImageUrl,
    preloadImage,
    preloadImages,
    createModal
};