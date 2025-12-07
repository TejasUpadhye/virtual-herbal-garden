"""
Real-time Price Scraper for Herbal Marketplace
Fetches actual prices from vendor websites
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
import json
import time
from datetime import datetime
import re

app = Flask(__name__)
CORS(app)

# User agent to avoid bot detection
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.5',
    'Accept-Encoding': 'gzip, deflate, br',
    'Connection': 'keep-alive',
}

def clean_price(price_text):
    """Extract numeric price from text"""
    if not price_text:
        return None
    # Remove currency symbols and extract numbers
    price_match = re.search(r'[\d,]+\.?\d*', price_text.replace(',', ''))
    if price_match:
        return float(price_match.group())
    return None

def scrape_amazon_price(search_query):
    """Scrape Amazon India for product price"""
    try:
        url = f"https://www.amazon.in/s?k={search_query.replace(' ', '+')}"
        response = requests.get(url, headers=HEADERS, timeout=10)
        
        if response.status_code == 200:
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find first product card
            product = soup.find('div', {'data-component-type': 's-search-result'})
            if product:
                # Try multiple price selectors (Amazon changes frequently)
                price_elem = (
                    product.find('span', {'class': 'a-price-whole'}) or
                    product.find('span', {'class': 'a-offscreen'})
                )
                
                if price_elem:
                    price = clean_price(price_elem.text)
                    
                    # Get rating
                    rating_elem = product.find('span', {'class': 'a-icon-alt'})
                    rating = 0
                    if rating_elem:
                        rating_text = rating_elem.text
                        rating_match = re.search(r'([\d.]+)', rating_text)
                        if rating_match:
                            rating = float(rating_match.group())
                    
                    return {
                        'name': 'Amazon',
                        'price': price,
                        'rating': rating,
                        'available': True,
                        'timestamp': datetime.now().isoformat()
                    }
        
        return None
    except Exception as e:
        print(f"Amazon scraping error: {str(e)}")
        return None

def scrape_1mg_price(search_query):
    """Scrape 1mg for product price"""
    try:
        url = f"https://www.1mg.com/search/all?name={search_query.replace(' ', '%20')}"
        response = requests.get(url, headers=HEADERS, timeout=10)
        
        if response.status_code == 200:
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find product card
            product = soup.find('div', {'class': 'style__product-card___1gbex'})
            if product:
                price_elem = product.find('span', {'class': 'style__price-tag___B2csA'})
                if price_elem:
                    price = clean_price(price_elem.text)
                    
                    return {
                        'name': '1mg',
                        'price': price,
                        'rating': 4.5,  # Default if not found
                        'available': True,
                        'timestamp': datetime.now().isoformat()
                    }
        
        return None
    except Exception as e:
        print(f"1mg scraping error: {str(e)}")
        return None

def get_fallback_prices(product_name):
    """Return fallback prices if scraping fails"""
    fallback_data = {
        'ashwagandha': [
            {'name': 'Amazon', 'price': 349, 'rating': 4.8},
            {'name': '1mg', 'price': 399, 'rating': 4.6},
            {'name': 'Patanjali', 'price': 299, 'rating': 4.5},
            {'name': 'Organic India', 'price': 450, 'rating': 4.9},
        ],
        'tulsi': [
            {'name': 'Amazon', 'price': 279, 'rating': 4.9},
            {'name': 'Organic India', 'price': 350, 'rating': 4.9},
            {'name': 'Himalaya', 'price': 295, 'rating': 4.8},
        ],
        'turmeric': [
            {'name': 'Amazon', 'price': 199, 'rating': 4.7},
            {'name': 'BigBasket', 'price': 189, 'rating': 4.5},
            {'name': 'Patanjali', 'price': 149, 'rating': 4.6},
            {'name': 'Organic India', 'price': 249, 'rating': 4.8},
        ],
        'cinnamon': [
            {'name': 'Amazon', 'price': 249, 'rating': 4.6},
            {'name': 'BigBasket', 'price': 229, 'rating': 4.5},
            {'name': 'Patanjali', 'price': 189, 'rating': 4.4},
            {'name': 'Organic India', 'price': 299, 'rating': 4.7},
        ],
        'cardamom': [
            {'name': 'Amazon', 'price': 599, 'rating': 4.8},
            {'name': 'BigBasket', 'price': 549, 'rating': 4.6},
            {'name': 'Patanjali', 'price': 499, 'rating': 4.5},
            {'name': 'Organic India', 'price': 649, 'rating': 4.9},
        ],
        'clove': [
            {'name': 'Amazon', 'price': 179, 'rating': 4.5},
            {'name': 'BigBasket', 'price': 159, 'rating': 4.4},
            {'name': 'Patanjali', 'price': 139, 'rating': 4.3},
            {'name': 'Organic India', 'price': 199, 'rating': 4.6},
        ],
    }
    
    for key in fallback_data:
        if key in product_name.lower():
            return fallback_data[key]
    
    # Default fallback
    return [
        {'name': 'Amazon', 'price': 299, 'rating': 4.7},
        {'name': 'Patanjali', 'price': 249, 'rating': 4.5},
    ]

@app.route('/api/prices/<product_name>', methods=['GET'])
def get_product_prices(product_name):
    """
    Get real-time prices for a product
    Example: /api/prices/ashwagandha
    """
    try:
        search_query = request.args.get('query', product_name)
        
        prices = []
        
        # Try to scrape Amazon
        amazon_data = scrape_amazon_price(search_query)
        if amazon_data:
            prices.append(amazon_data)
        
        # Try to scrape 1mg
        time.sleep(1)  # Rate limiting
        onemg_data = scrape_1mg_price(search_query)
        if onemg_data:
            prices.append(onemg_data)
        
        # If no prices found, use fallback
        if not prices:
            prices = get_fallback_prices(product_name)
        
        return jsonify({
            'success': True,
            'product': product_name,
            'vendors': prices,
            'timestamp': datetime.now().isoformat(),
            'note': 'Live scraping may fail due to anti-bot measures. Using fallback data if needed.'
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'vendors': get_fallback_prices(product_name)
        }), 500

@app.route('/api/bulk-prices', methods=['POST'])
def get_bulk_prices():
    """
    Get prices for multiple products at once
    POST body: {"products": ["ashwagandha", "tulsi", "turmeric"]}
    """
    try:
        data = request.get_json()
        products = data.get('products', [])
        
        results = {}
        for product in products:
            # Get prices for each product
            prices = []
            
            # Try Amazon
            amazon_data = scrape_amazon_price(product)
            if amazon_data:
                prices.append(amazon_data)
            
            time.sleep(1)  # Rate limiting
            
            # Use fallback if scraping failed
            if not prices:
                prices = get_fallback_prices(product)
            
            results[product] = prices
        
        return jsonify({
            'success': True,
            'results': results,
            'timestamp': datetime.now().isoformat()
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Price scraper API is running',
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    print("=" * 60)
    print("🌿 Herbal Marketplace Price Scraper API")
    print("=" * 60)
    print("Starting Flask server on http://localhost:5000")
    print("\nAvailable Endpoints:")
    print("  GET  /api/health - Health check")
    print("  GET  /api/prices/<product_name> - Get prices for a product")
    print("  POST /api/bulk-prices - Get prices for multiple products")
    print("\nNote: Web scraping may be blocked by anti-bot measures.")
    print("      The API will use fallback data when scraping fails.")
    print("=" * 60)
    
    app.run(debug=True, port=5000, host='0.0.0.0')
