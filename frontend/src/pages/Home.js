import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllProducts, searchProducts, addToCart } from '../services/api';
import { isAuthenticated } from '../services/auth';
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchProducts();
      return;
    }
    try {
      const response = await searchProducts(searchTerm);
      setProducts(response.data);
    } catch (error) {
      console.error('Error searching products:', error);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    try {
      await addToCart({ productId, quantity: 1 });
      alert('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add product to cart');
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  // Convert USD to INR (approximate rate: 1 USD = 83 INR)
  const convertToINR = (usdPrice) => {
    return Math.round(usdPrice * 83);
  };

  const formatINR = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return <div className="loading">Loading products</div>;
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            Next Generation
            <span className="gradient-text"> Shopping Experience</span>
          </h1>
          <p className="hero-subtitle">
            Discover premium products with immersive shopping experiences, exclusive deals, and lightning-fast delivery.
          </p>
          <div className="hero-buttons">
            <button className="cta-primary" onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}>
              Shop Now
            </button>
            <button className="cta-secondary">
              Explore Deals
            </button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-product product-1">
            <div className="product-glow"></div>
            💻
          </div>
          <div className="floating-product product-2">
            <div className="product-glow"></div>
            🎧
          </div>
          <div className="floating-product product-3">
            <div className="product-glow"></div>
            ⌚
          </div>
        </div>
      </section>

      {/* Search Section */}
      <div className="search-section" id="products">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for premium products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="search-button">Search</button>
        </form>
      </div>
      
      {/* Products Grid */}
      <div className="products-section">
        <h2 className="section-title">
          Featured <span className="gradient-text">Products</span>
        </h2>
        
        <div className="products-grid">
          {products.length === 0 ? (
            <p className="no-products">No products found</p>
          ) : (
            products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-badge">New</div>
                <div onClick={() => handleProductClick(product.id)} className="product-image-container">
                  <img
                    src={product.imageUrl || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-overlay">
                    <span className="view-details">View Details</span>
                  </div>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{formatINR(convertToINR(product.price))}</p>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className="add-to-cart-btn"
                  >
                    <span>Add to Cart</span>
                    <span className="cart-icon">🛒</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
