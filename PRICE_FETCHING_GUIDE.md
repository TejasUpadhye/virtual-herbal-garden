# Real-Time Price Fetching Setup Guide

## 🔴 IMPORTANT: Real vs Hardcoded Prices

### Current Status:
- **Hardcoded Prices**: The marketplace currently uses static sample prices
- **Real-Time Prices**: Can be enabled by running the Python backend

## Why Scraping Real Prices is Challenging:

1. **Anti-Bot Protection**: Most e-commerce sites (Amazon, 1mg, etc.) have:
   - CAPTCHA challenges
   - IP rate limiting
   - Bot detection algorithms
   - JavaScript rendering requirements

2. **Legal Concerns**: Web scraping may violate Terms of Service

3. **Better Alternatives**:
   - **Affiliate APIs** (Amazon Product Advertising API)
   - **Official Partner APIs** (1mg, Netmeds partner programs)
   - **Price Comparison Services** (PriceWise, MySmartPrice APIs)

## Setup Options:

### Option 1: Run Local Price Scraper (Basic - May Fail)

```bash
# Install Python dependencies
pip install -r requirements.txt

# Run the Flask backend
python price_scraper.py
```

Then open marketplace.html - it will try to fetch real prices.

**Limitations**:
- Amazon/1mg may block requests
- Needs frequent updates to scraper selectors
- Rate limiting will slow down fetching
- CAPTCHA may appear

### Option 2: Use Affiliate APIs (Recommended for Production)

#### Amazon Product Advertising API:
1. Sign up at: https://affiliate-program.amazon.in/
2. Apply for Product Advertising API access
3. Get API credentials
4. Update backend with official API

#### 1mg Partner Program:
1. Contact: https://www.1mg.com/
2. Request API access for affiliate partners

### Option 3: Manual Price Updates (Most Reliable)

Keep the hardcoded prices but update them manually every week:
1. Visit actual vendor websites
2. Update prices in `marketplace.js`
3. Add timestamp to show "Updated: Nov 23, 2025"

### Option 4: Use RapidAPI Services (Paid but Reliable)

1. Sign up at: https://rapidapi.com/
2. Subscribe to price comparison APIs:
   - Real-Time Amazon Data API
   - E-commerce Product Search APIs
3. Update backend with RapidAPI key

## Technical Implementation:

### Current Implementation:
- `marketplace.js`: Frontend with API integration ready
- `price_scraper.py`: Backend Flask API for scraping
- `requirements.txt`: Python dependencies

### To Enable Real-Time Prices:

1. **Start Backend**:
```bash
cd virtual-herbal-garden
pip install -r requirements.txt
python price_scraper.py
```

2. **Backend will run on**: http://localhost:5000

3. **Frontend automatically detects**: If backend is running, it fetches real prices

4. **Fallback**: If backend is down, uses hardcoded prices

## Testing the Setup:

1. Open browser console (F12)
2. Open marketplace.html
3. Look for console messages:
   - "✓ Price API is online - fetching real-time prices" = Working!
   - "⚠ Price API not available - using fallback prices" = Using hardcoded data

## API Endpoints:

- `GET /api/health` - Check if backend is running
- `GET /api/prices/<product_name>` - Get prices for one product
- `POST /api/bulk-prices` - Get prices for multiple products

## Recommendations:

For your project, I recommend:

1. **Development Phase**: Use hardcoded prices (current setup)
2. **Testing Phase**: Run local scraper to test functionality
3. **Production Phase**: 
   - Get official API access from vendors
   - Or partner with price comparison services
   - Or update prices manually weekly

## Files Created:

- `price_scraper.py` - Flask backend for scraping
- `requirements.txt` - Python dependencies
- `PRICE_FETCHING_GUIDE.md` - This guide
- `marketplace.js` - Updated with API integration

## Note on Category Buttons:

The 3 category buttons (Essential Oils, Capsules, Dried Herbs) are currently decorative. They:
- Filter products by category when clicked
- Are limited by the 8 sample products in the database

To make them fully functional, add more products to each category in `marketplace.js`.
