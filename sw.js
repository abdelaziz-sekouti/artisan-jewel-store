// Service Worker for Artisan Jewel Store
const CACHE_NAME = 'artisan-jewel-v1';
const STATIC_CACHE_NAME = 'artisan-jewel-static-v1';
const RUNTIME_CACHE_NAME = 'artisan-jewel-runtime-v1';

// Files to cache for offline functionality
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/assets/css/style.css',
    '/assets/js/main.js',
    '/assets/js/performance.js',
    '/assets/images/logo.png',
    '/favicon.ico',
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('Service Worker: Static assets cached');
                return self.skipWaiting();
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== STATIC_CACHE_NAME && cacheName !== RUNTIME_CACHE_NAME) {
                            console.log('Service Worker: Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker: Activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip cross-origin requests for Google Analytics
    if (url.hostname.includes('google-analytics.com') || url.hostname.includes('googletagmanager.com')) {
        return;
    }
    
    event.respondWith(handleRequest(request));
});

async function handleRequest(request) {
    const url = new URL(request.url);
    
    try {
        // For static assets, try cache first
        if (isStaticAsset(url)) {
            return await serveFromCache(request, STATIC_CACHE_NAME) || await fetchAndCache(request, STATIC_CACHE_NAME);
        }
        
        // For images, try runtime cache
        if (isImage(url)) {
            return await serveFromCache(request, RUNTIME_CACHE_NAME) || await fetchAndCache(request, RUNTIME_CACHE_NAME);
        }
        
        // For HTML pages, try network first with cache fallback
        if (isHtmlPage(url)) {
            try {
                const networkResponse = await fetch(request);
                if (networkResponse.ok) {
                    // Cache successful HTML responses
                    const cache = await caches.open(RUNTIME_CACHE_NAME);
                    cache.put(request, networkResponse.clone());
                    return networkResponse;
                }
            } catch (error) {
                console.log('Network failed, trying cache for HTML');
                return await serveFromCache(request, RUNTIME_CACHE_NAME) || await serveOfflinePage();
            }
        }
        
        // For all other requests, try network first
        return await fetch(request);
        
    } catch (error) {
        console.error('Fetch failed:', error);
        
        // Serve offline page for navigation requests
        if (request.mode === 'navigate') {
            return await serveOfflinePage();
        }
        
        // Return error response
        return new Response('Network error occurred', {
            status: 408,
            headers: { 'Content-Type': 'text/plain' }
        });
    }
}

function isStaticAsset(url) {
    return url.pathname.includes('/assets/') || 
           url.pathname.includes('/manifest.json') ||
           url.hostname.includes('fonts.googleapis.com') ||
           url.hostname.includes('fonts.gstatic.com') ||
           url.hostname.includes('cdnjs.cloudflare.com');
}

function isImage(url) {
    return url.hostname.includes('images.unsplash.com') ||
           url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i);
}

function isHtmlPage(url) {
    return url.pathname === '/' || 
           url.pathname.endsWith('.html') ||
           url.hash.includes('#');
}

async function serveFromCache(request, cacheName) {
    const cache = await caches.open(cacheName);
    const response = await cache.match(request);
    
    if (response) {
        console.log('Serving from cache:', request.url);
        return response;
    }
    
    return null;
}

async function fetchAndCache(request, cacheName) {
    try {
        console.log('Fetching and caching:', request.url);
        const response = await fetch(request);
        
        if (response.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, response.clone());
        }
        
        return response;
    } catch (error) {
        console.error('Fetch failed:', error);
        throw error;
    }
}

async function serveOfflinePage() {
    const offlineResponse = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Offline - Artisan Jewel Store</title>
            <style>
                body {
                    font-family: 'Inter', sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                    background: linear-gradient(135deg, #faf9f6 0%, #f3f4f6 100%);
                    color: #1e293b;
                }
                .offline-container {
                    text-align: center;
                    padding: 2rem;
                    background: white;
                    border-radius: 1rem;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                    max-width: 400px;
                }
                .gem-icon {
                    font-size: 4rem;
                    color: #d4af37;
                    margin-bottom: 1rem;
                }
                h1 {
                    color: #1e293b;
                    margin-bottom: 1rem;
                }
                p {
                    color: #64748b;
                    margin-bottom: 2rem;
                }
                .retry-btn {
                    background: #1e293b;
                    color: white;
                    border: none;
                    padding: 0.75rem 2rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    font-size: 1rem;
                    transition: background 0.3s ease;
                }
                .retry-btn:hover {
                    background: #334155;
                }
            </style>
        </head>
        <body>
            <div class="offline-container">
                <div class="gem-icon">
                    <i class="fas fa-gem"></i>
                </div>
                <h1>You're Offline</h1>
                <p>It looks like you've lost your internet connection. Some features may not be available until you're back online.</p>
                <button class="retry-btn" onclick="window.location.reload()">
                    Try Again
                </button>
            </div>
        </body>
        </html>
    `;
    
    return new Response(offlineResponse, {
        headers: { 'Content-Type': 'text/html' }
    });
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    console.log('Background sync triggered');
    
    // Sync any queued actions (add to cart, etc.)
    try {
        const cache = await caches.open(RUNTIME_CACHE_NAME);
        const keys = await cache.keys();
        
        for (const request of keys) {
            if (request.url.includes('/api/sync')) {
                try {
                    // Try to replay the request
                    const response = await fetch(request);
                    if (response.ok) {
                        // Remove from cache on success
                        await cache.delete(request);
                        console.log('Background sync successful for:', request.url);
                    }
                } catch (error) {
                    console.log('Background sync failed for:', request.url);
                }
            }
        }
    } catch (error) {
        console.error('Background sync error:', error);
    }
}

// Push notifications
self.addEventListener('push', (event) => {
    if (event.data) {
        const options = {
            body: event.data.text(),
            icon: '/assets/icons/icon-192x192.png',
            badge: '/assets/icons/badge-72x72.png',
            vibrate: [100, 50, 100],
            data: {
                dateOfArrival: Date.now(),
                primaryKey: 1
            },
            actions: [
                {
                    action: 'explore',
                    title: 'Explore Collection',
                    icon: '/assets/icons/checkmark.png'
                },
                {
                    action: 'close',
                    title: 'Close',
                    icon: '/assets/icons/xmark.png'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification('Artisan Jewel Store', options)
        );
    }
});

self.addEventListener('notificationclick', (event) => {
    console.log('Notification click received.');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Periodic sync for content updates
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'content-sync') {
        event.waitUntil(updateContent());
    }
});

async function updateContent() {
    console.log('Periodic content sync triggered');
    
    try {
        // Check for updated content
        const response = await fetch('/api/content-update-check');
        const hasUpdates = await response.json();
        
        if (hasUpdates) {
            // Clear runtime cache to force refresh
            const cache = await caches.open(RUNTIME_CACHE_NAME);
            const keys = await cache.keys();
            await Promise.all(keys.map(key => cache.delete(key)));
            
            // Notify user about updates
            const clients = await self.clients.matchAll();
            clients.forEach(client => {
                client.postMessage({ type: 'CONTENT_UPDATED' });
            });
        }
    } catch (error) {
        console.error('Content sync failed:', error);
    }
}