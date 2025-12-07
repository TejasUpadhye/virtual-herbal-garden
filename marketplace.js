// Real-time Price Fetching Configuration
const PRICE_API_URL = 'http://localhost:5000/api'; // Flask backend URL
const PRICE_API_ENABLED = true; // Enable real-time price fetching
const PRICE_UPDATE_INTERVAL = 3600000; // Update every hour
const PRICE_CACHE = {}; // Cache prices to reduce API calls

// Product Database with Real Vendor Integration
// Prices will be fetched from backend API when available

const productsDatabase = [
    {
        id: 1,
        name: "Organic Ashwagandha Powder",
        description: "Premium quality Withania somnifera root powder for stress relief and vitality",
        category: "powder",
        image: "https://images.unsplash.com/photo-1606244864456-8bee63fce472?w=400",
        rating: 4.7,
        reviews: 2341,
        discount: "25% OFF",
        searchQuery: "ashwagandha powder organic",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.8,
                reviews: 1523,
                price: 349,
                originalPrice: 499,
                url: "https://www.amazon.in/s?k=ashwagandha+powder",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "1mg",
                logo: "1mg",
                rating: 4.6,
                reviews: 892,
                price: 399,
                originalPrice: 549,
                url: "https://www.1mg.com/search/all?name=ashwagandha",
                deliveryDays: 3,
                freeShipping: true
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.5,
                reviews: 1245,
                price: 299,
                originalPrice: 450,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.9,
                reviews: 678,
                price: 450,
                originalPrice: 599,
                url: "https://www.organicindia.com/",
                deliveryDays: 4,
                freeShipping: true
            },
            {
                name: "Himalaya",
                logo: "HIM",
                rating: 4.7,
                reviews: 1890,
                price: 375,
                originalPrice: 499,
                url: "https://himalayawellness.in/",
                deliveryDays: 3,
                freeShipping: true
            }
        ]
    },
    {
        id: 2,
        name: "Holy Basil (Tulsi) Capsules",
        description: "Pure Ocimum sanctum extract for immunity and respiratory health",
        category: "capsules",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
        rating: 4.8,
        reviews: 1876,
        discount: "30% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.9,
                reviews: 1234,
                price: 279,
                originalPrice: 399,
                url: "https://www.amazon.in/s?k=tulsi+capsules",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "Netmeds",
                logo: "NET",
                rating: 4.7,
                reviews: 543,
                price: 299,
                originalPrice: 429,
                url: "https://www.netmeds.com/",
                deliveryDays: 4,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.9,
                reviews: 890,
                price: 350,
                originalPrice: 499,
                url: "https://www.organicindia.com/",
                deliveryDays: 3,
                freeShipping: true
            },
            {
                name: "Himalaya",
                logo: "HIM",
                rating: 4.8,
                reviews: 2156,
                price: 295,
                originalPrice: 420,
                url: "https://himalayawellness.in/",
                deliveryDays: 3,
                freeShipping: true
            }
        ]
    },
    {
        id: 3,
        name: "Turmeric (Haldi) Powder",
        description: "Organic Curcuma longa with high curcumin content for inflammation",
        category: "powder",
        image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400",
        rating: 4.6,
        reviews: 3421,
        discount: "20% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.7,
                reviews: 2341,
                price: 199,
                originalPrice: 249,
                url: "https://www.amazon.in/s?k=turmeric+powder+organic",
                deliveryDays: 1,
                freeShipping: true
            },
            {
                name: "BigBasket",
                logo: "BB",
                rating: 4.5,
                reviews: 876,
                price: 189,
                originalPrice: 239,
                url: "https://www.bigbasket.com/",
                deliveryDays: 2,
                freeShipping: false
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.6,
                reviews: 1567,
                price: 149,
                originalPrice: 199,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.8,
                reviews: 543,
                price: 249,
                originalPrice: 329,
                url: "https://www.organicindia.com/",
                deliveryDays: 4,
                freeShipping: true
            }
        ]
    },
    {
        id: 4,
        name: "Brahmi (Bacopa) Capsules",
        description: "Bacopa monnieri extract for memory, focus and cognitive function",
        category: "capsules",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400",
        rating: 4.7,
        reviews: 1654,
        discount: "28% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.8,
                reviews: 987,
                price: 359,
                originalPrice: 499,
                url: "https://www.amazon.in/s?k=brahmi+capsules",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "1mg",
                logo: "1mg",
                rating: 4.6,
                reviews: 654,
                price: 399,
                originalPrice: 549,
                url: "https://www.1mg.com/search/all?name=brahmi",
                deliveryDays: 3,
                freeShipping: true
            },
            {
                name: "Himalaya",
                logo: "HIM",
                rating: 4.7,
                reviews: 1234,
                price: 325,
                originalPrice: 450,
                url: "https://himalayawellness.in/",
                deliveryDays: 3,
                freeShipping: true
            },
            {
                name: "Zandu",
                logo: "ZAN",
                rating: 4.5,
                reviews: 432,
                price: 379,
                originalPrice: 525,
                url: "https://zandu.com/",
                deliveryDays: 4,
                freeShipping: false
            }
        ]
    },
    {
        id: 5,
        name: "Neem Powder (Azadirachta)",
        description: "Pure neem leaf powder for skin health and blood purification",
        category: "powder",
        image: "https://images.unsplash.com/photo-1612624066832-3b09bf8b7cd9?w=400",
        rating: 4.5,
        reviews: 2198,
        discount: "22% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.6,
                reviews: 1432,
                price: 229,
                originalPrice: 299,
                url: "https://www.amazon.in/s?k=neem+powder",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.4,
                reviews: 876,
                price: 179,
                originalPrice: 230,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.7,
                reviews: 543,
                price: 299,
                originalPrice: 399,
                url: "https://www.organicindia.com/",
                deliveryDays: 4,
                freeShipping: true
            },
            {
                name: "Khadi Natural",
                logo: "KHA",
                rating: 4.5,
                reviews: 321,
                price: 249,
                originalPrice: 320,
                url: "https://khadinatural.com/",
                deliveryDays: 6,
                freeShipping: false
            }
        ]
    },
    {
        id: 6,
        name: "Triphala Powder",
        description: "Traditional blend of Amla, Haritaki & Bibhitaki for digestion",
        category: "powder",
        image: "https://images.unsplash.com/photo-1505944357-c8fb4b11e87e?w=400",
        rating: 4.8,
        reviews: 2876,
        discount: "35% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.9,
                reviews: 1876,
                price: 259,
                originalPrice: 399,
                url: "https://www.amazon.in/s?k=triphala+powder",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.7,
                reviews: 1234,
                price: 199,
                originalPrice: 299,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.9,
                reviews: 765,
                price: 329,
                originalPrice: 499,
                url: "https://www.organicindia.com/",
                deliveryDays: 4,
                freeShipping: true
            },
            {
                name: "Baidyanath",
                logo: "BAI",
                rating: 4.6,
                reviews: 987,
                price: 279,
                originalPrice: 429,
                url: "https://www.baidyanath.com/",
                deliveryDays: 4,
                freeShipping: false
            }
        ]
    },
    {
        id: 7,
        name: "Giloy (Guduchi) Capsules",
        description: "Tinospora cordifolia extract for immunity and fever management",
        category: "capsules",
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400",
        rating: 4.7,
        reviews: 1543,
        discount: "26% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.8,
                reviews: 1098,
                price: 369,
                originalPrice: 499,
                url: "https://www.amazon.in/s?k=giloy+capsules",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "1mg",
                logo: "1mg",
                rating: 4.6,
                reviews: 543,
                price: 399,
                originalPrice: 539,
                url: "https://www.1mg.com/search/all?name=giloy",
                deliveryDays: 3,
                freeShipping: true
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.5,
                reviews: 876,
                price: 299,
                originalPrice: 399,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Himalaya",
                logo: "HIM",
                rating: 4.7,
                reviews: 1432,
                price: 349,
                originalPrice: 469,
                url: "https://himalayawellness.in/",
                deliveryDays: 3,
                freeShipping: true
            }
        ]
    },
    {
        id: 8,
        name: "Amla (Indian Gooseberry) Powder",
        description: "Vitamin C rich Emblica officinalis for hair and immunity",
        category: "powder",
        image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=400",
        rating: 4.6,
        reviews: 2654,
        discount: "24% OFF",
        vendors: [
            {
                name: "Amazon",
                logo: "AMZ",
                rating: 4.7,
                reviews: 1765,
                price: 189,
                originalPrice: 249,
                url: "https://www.amazon.in/s?k=amla+powder",
                deliveryDays: 2,
                freeShipping: true
            },
            {
                name: "Patanjali",
                logo: "PAT",
                rating: 4.5,
                reviews: 1234,
                price: 149,
                originalPrice: 199,
                url: "https://www.patanjaliayurved.net/",
                deliveryDays: 5,
                freeShipping: false
            },
            {
                name: "Khadi Natural",
                logo: "KHA",
                rating: 4.6,
                reviews: 432,
                price: 199,
                originalPrice: 269,
                url: "https://khadinatural.com/",
                deliveryDays: 6,
                freeShipping: false
            },
            {
                name: "Organic India",
                logo: "OIN",
                rating: 4.8,
                reviews: 654,
                price: 249,
                originalPrice: 329,
                url: "https://www.organicindia.com/",
                deliveryDays: 4,
                freeShipping: true
            }
        ]
    }
];

let currentProducts = [...productsDatabase];
let currentProduct = null;

// Fetch real-time prices from backend API
async function fetchRealTimePrices(productName, searchQuery) {
    try {
        const cacheKey = productName.toLowerCase();
        
        // Check cache first
        if (PRICE_CACHE[cacheKey] && 
            (Date.now() - PRICE_CACHE[cacheKey].timestamp) < PRICE_UPDATE_INTERVAL) {
            console.log(`Using cached prices for ${productName}`);
            return PRICE_CACHE[cacheKey].data;
        }
        
        console.log(`Fetching real-time prices for ${productName}...`);
        const response = await fetch(
            `${PRICE_API_URL}/prices/${encodeURIComponent(productName)}?query=${encodeURIComponent(searchQuery)}`,
            { method: 'GET', headers: { 'Content-Type': 'application/json' } }
        );
        
        if (!response.ok) {
            throw new Error(`API returned status ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success && data.vendors) {
            // Cache the results
            PRICE_CACHE[cacheKey] = {
                data: data.vendors,
                timestamp: Date.now()
            };
            
            console.log(`✓ Fetched ${data.vendors.length} real-time prices for ${productName}`);
            return data.vendors;
        }
        
        return null;
    } catch (error) {
        console.warn(`Failed to fetch real-time prices for ${productName}:`, error.message);
        console.log('Using fallback prices from database');
        return null;
    }
}

// Update product with real-time prices
async function updateProductPrices(product) {
    if (!PRICE_API_ENABLED) {
        return product;
    }
    
    const searchQuery = product.searchQuery || product.name;
    const realTimePrices = await fetchRealTimePrices(product.name, searchQuery);
    
    if (realTimePrices && realTimePrices.length > 0) {
        // Merge real-time prices with existing vendor data
        const updatedVendors = product.vendors.map(vendor => {
            const realTimeData = realTimePrices.find(rt => 
                rt.name.toLowerCase() === vendor.name.toLowerCase()
            );
            
            if (realTimeData && realTimeData.price) {
                return {
                    ...vendor,
                    price: Math.round(realTimeData.price),
                    originalPrice: Math.round(realTimeData.price * 1.35), // Calculate original
                    rating: realTimeData.rating || vendor.rating,
                    lastUpdated: new Date().toISOString()
                };
            }
            
            return vendor;
        });
        
        return { ...product, vendors: updatedVendors };
    }
    
    return product;
}

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    // Show loading indicator
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '<div style="text-align: center; padding: 3rem; color: var(--text-secondary);">Loading products...</div>';
    
    // Check if API is available
    if (PRICE_API_ENABLED) {
        try {
            const healthCheck = await fetch(`${PRICE_API_URL}/health`);
            if (healthCheck.ok) {
                console.log('✓ Price API is online - fetching real-time prices');
            } else {
                console.warn('⚠ Price API not responding - using fallback prices');
            }
        } catch (error) {
            console.warn('⚠ Price API not available - using fallback prices');
            console.log('To enable real-time prices, run: python price_scraper.py');
        }
    }
    
    loadProducts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const sortFilter = document.getElementById('sortFilter');
    
    searchInput.addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });
    
    sortFilter.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });
}

// Load products into grid
async function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    // Update prices for each product if API is enabled
    if (PRICE_API_ENABLED) {
        const updatePromises = currentProducts.map(product => updateProductPrices(product));
        currentProducts = await Promise.all(updatePromises);
    }
    
    currentProducts.forEach(product => {
        const minPrice = Math.min(...product.vendors.map(v => v.price));
        const maxPrice = Math.max(...product.vendors.map(v => v.price));
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.onclick = () => showComparison(product.id);
        
        // Check if prices were recently updated
        const hasRealTimePrices = product.vendors.some(v => v.lastUpdated);
        const priceIndicator = hasRealTimePrices 
            ? '<span style="color: var(--accent-green); font-size: 0.85rem;">🔴 Live Prices</span>' 
            : '';
        
        productCard.innerHTML = `
            <div class="product-badge">${product.discount}</div>
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-meta">
                <span class="rating">
                    <i class="fas fa-star"></i> ${product.rating}
                </span>
                <span class="vendor-count">
                    <i class="fas fa-store"></i> ${product.vendors.length} vendors
                </span>
            </div>
            <div class="price-range">
                <span class="price">₹${minPrice} - ₹${maxPrice}</span>
                ${priceIndicator}
            </div>
            <button class="compare-btn">
                <i class="fas fa-balance-scale"></i>
                Compare Prices
            </button>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Show price comparison modal
function showComparison(productId) {
    currentProduct = productsDatabase.find(p => p.id === productId);
    if (!currentProduct) return;
    
    // Update modal product header
    document.getElementById('modalProductImage').src = currentProduct.image;
    document.getElementById('modalProductName').textContent = currentProduct.name;
    document.getElementById('modalProductDesc').textContent = currentProduct.description;
    document.getElementById('modalRating').textContent = currentProduct.rating;
    document.getElementById('modalReviews').textContent = `(${currentProduct.reviews.toLocaleString()} reviews)`;
    
    // Load vendors
    const vendorList = document.getElementById('vendorList');
    vendorList.innerHTML = '';
    
    // Sort vendors by price (lowest first)
    const sortedVendors = [...currentProduct.vendors].sort((a, b) => a.price - b.price);
    
    sortedVendors.forEach((vendor, index) => {
        const savings = vendor.originalPrice - vendor.price;
        const savingsPercent = Math.round((savings / vendor.originalPrice) * 100);
        const isBestDeal = index === 0;
        
        const vendorCard = document.createElement('div');
        vendorCard.className = `vendor-card ${isBestDeal ? 'best-deal' : ''}`;
        
        vendorCard.innerHTML = `
            ${isBestDeal ? '<span class="best-deal-badge">🏆 BEST DEAL</span>' : ''}
            <div class="vendor-info">
                <div class="vendor-logo">${vendor.logo}</div>
                <div class="vendor-details">
                    <h4>${vendor.name}</h4>
                    <div class="vendor-rating">
                        <span class="stars">
                            <i class="fas fa-star"></i> ${vendor.rating}
                        </span>
                        <span>(${vendor.reviews.toLocaleString()} reviews)</span>
                        <span>• Delivery: ${vendor.deliveryDays} days</span>
                        ${vendor.freeShipping ? '<span style="color: var(--accent-green)">• FREE Shipping</span>' : ''}
                    </div>
                </div>
            </div>
            <div class="vendor-pricing">
                <div class="vendor-price">₹${vendor.price}</div>
                <div class="original-price">₹${vendor.originalPrice}</div>
                <div class="savings">Save ₹${savings} (${savingsPercent}%)</div>
            </div>
            <div class="vendor-actions">
                <button class="buy-btn" onclick="redirectToVendor('${vendor.url}', '${vendor.name}', '${currentProduct.name}')">
                    <i class="fas fa-shopping-cart"></i> Buy Now
                </button>
                <button class="visit-btn" onclick="window.open('${vendor.url}', '_blank')">
                    <i class="fas fa-external-link-alt"></i> Visit
                </button>
            </div>
        `;
        
        vendorList.appendChild(vendorCard);
    });
    
    // Show modal
    document.getElementById('compareModal').classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('compareModal').classList.remove('active');
}

// Redirect to vendor
function redirectToVendor(url, vendorName, productName) {
    console.log(`Redirecting to ${vendorName} for ${productName}`);
    window.open(url, '_blank');
}

// Search products
function searchProducts(query) {
    if (!query.trim()) {
        currentProducts = [...productsDatabase];
    } else {
        const searchTerm = query.toLowerCase();
        currentProducts = productsDatabase.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    loadProducts();
}

// Sort products
function sortProducts(sortType) {
    switch(sortType) {
        case 'price-low':
            currentProducts.sort((a, b) => {
                const minA = Math.min(...a.vendors.map(v => v.price));
                const minB = Math.min(...b.vendors.map(v => v.price));
                return minA - minB;
            });
            break;
        case 'price-high':
            currentProducts.sort((a, b) => {
                const maxA = Math.max(...a.vendors.map(v => v.price));
                const maxB = Math.max(...b.vendors.map(v => v.price));
                return maxB - maxA;
            });
            break;
        case 'discount':
            currentProducts.sort((a, b) => {
                const discountA = parseInt(a.discount);
                const discountB = parseInt(b.discount);
                return discountB - discountA;
            });
            break;
        default: // popular
            currentProducts.sort((a, b) => b.reviews - a.reviews);
    }
    loadProducts();
}

// Filter by category
function filterByCategory(category) {
    currentProducts = productsDatabase.filter(product => product.category === category);
    loadProducts();
    
    // Scroll to products section
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
}

// Close modal on outside click
document.getElementById('compareModal').addEventListener('click', (e) => {
    if (e.target.id === 'compareModal') {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
