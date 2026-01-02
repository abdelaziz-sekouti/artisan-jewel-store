#!/usr/bin/env node

// Simple performance check script
// In a real project, this would integrate with Lighthouse CI or similar tools

const fs = require('fs');
const path = require('path');

console.log('🔍 Running performance checks for Artisan Jewel Store...\n');

// Check if critical files exist
const criticalFiles = [
    'index.html',
    'assets/js/main.js',
    'assets/js/performance.js',
    'assets/css/critical.css',
    'assets/css/components.css',
    'sw.js'
];

let allFilesExist = true;

criticalFiles.forEach(file => {
    const filePath = path.join(process.cwd(), file);
    if (fs.existsSync(filePath)) {
        const stats = fs.statSync(filePath);
        const fileSizeKB = (stats.size / 1024).toFixed(2);
        console.log(`✅ ${file} - ${fileSizeKB} KB`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

console.log('\n📊 Performance Summary:');
if (allFilesExist) {
    console.log('✅ All critical files are present');
} else {
    console.log('❌ Some critical files are missing');
    process.exit(1);
}

// Check file sizes
const jsFiles = [
    'assets/js/main.js',
    'assets/js/performance.js',
    'assets/js/components/ProductCard.js',
    'assets/js/components/CartModal.js',
    'assets/js/components/SearchFilter.js'
];

let totalJSSize = 0;
jsFiles.forEach(file => {
    const filePath = path.join(process.cwd(), file);
    if (fs.existsSync(filePath)) {
        const stats = fs.statSync(filePath);
        totalJSSize += stats.size;
    }
});

console.log(`📦 Total JavaScript size: ${(totalJSSize / 1024).toFixed(2)} KB`);

// Check HTML file size
const htmlPath = path.join(process.cwd(), 'index.html');
if (fs.existsSync(htmlPath)) {
    const htmlStats = fs.statSync(htmlPath);
    console.log(`📄 HTML size: ${(htmlStats.size / 1024).toFixed(2)} KB`);
    
    if (htmlStats.size > 1024 * 100) { // 100KB warning
        console.log('⚠️  HTML file is large, consider optimizing');
    }
}

console.log('\n🎯 Performance Recommendations:');
console.log('• Ensure images are optimized and use WebP format');
console.log('• Implement lazy loading for below-the-fold images');
console.log('• Minify CSS and JavaScript in production');
console.log('• Use CDN for static assets');
console.log('• Enable Gzip compression on server');
console.log('• Implement proper caching headers');

console.log('\n✅ Performance check completed');