import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, Menu, X, Leaf, User } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setSelectedProductId?: (id: string | null) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, setSelectedProductId }) => {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter products based on search query
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.categoryLabel.toLowerCase().includes(query)
      ).slice(0, 5); // Limit to 5 suggestions
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // Click outside search suggestions container to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductSelect = (id: string) => {
    if (setSelectedProductId) {
      setSelectedProductId(id);
      setCurrentPage('product-details');
    } else {
      // Fallback if setSelectedProductId is not passed
      setCurrentPage(`product-${id}`);
    }
    setSearchQuery('');
    setShowSuggestions(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (searchQuery.trim().length > 0) {
        // Navigate to shop and clear search
        navigateTo('shop');
        setShowSuggestions(false);
      }
    }
  };

  return (
    <>
      {/* Top Announcement Sliding Ticker */}
      <div className="announcement-ticker-bar">
        <div className="ticker-track">
          <div className="ticker-text-wrapper">
            <span>⚡ NEXT DAY DELIVERY AVAILABLE IN INDORE</span>
            <span>🌱 FREE DELIVERY ON ALL ORDERS ABOVE ₹499</span>
            <span>🏵️ GET 4 AIR-PURIFYING PLANTS AT JUST ₹699!</span>
            <span>🛡️ 100% ORGANIC & SAFE FOR KIDS AND PETS</span>
            <span>⚡ NEXT DAY DELIVERY AVAILABLE IN INDORE</span>
            <span>🌱 FREE DELIVERY ON ALL ORDERS ABOVE ₹499</span>
            <span>🏵️ GET 4 AIR-PURIFYING PLANTS AT JUST ₹699!</span>
            <span>🛡️ 100% ORGANIC & SAFE FOR KIDS AND PETS</span>
          </div>
        </div>
      </div>

      <header className={`header ${isScrolled ? 'header-active' : ''}`}>
        <div className="container header-inner-wrapper">
          {/* Main Top Row */}
          <div className="header-main-row">
            {/* Mobile Hamburger on Left */}
            <button
              className="header-btn mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              title="Open Menu"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <div className="logo flex-center" style={{ gap: '0.4rem', cursor: 'pointer' }} onClick={() => navigateTo('home')}>
              <Leaf size={24} style={{ color: 'var(--primary-main)' }} />
              OUR<span>maali.</span>
            </div>

            {/* Search Bar in center */}
            <div className="header-search-container" ref={searchContainerRef}>
              <div className="search-bar-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search for organic sprays, soil, growtabs, plants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  onFocus={() => searchQuery.trim().length > 0 && setShowSuggestions(true)}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="clear-search-btn">
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="search-suggestions-dropdown">
                  <div className="suggestions-header">Product Suggestions</div>
                  <ul className="suggestions-list">
                    {suggestions.map((product) => (
                      <li
                        key={product.id}
                        className="suggestion-item"
                        onClick={() => handleProductSelect(product.id)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="suggestion-thumbnail"
                        />
                        <div className="suggestion-info">
                          <span className="suggestion-name">{product.name}</span>
                          <span className="suggestion-meta">
                            {product.categoryLabel} • ₹{product.mrp}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="suggestions-footer" onClick={() => { navigateTo('shop'); setSearchQuery(''); }}>
                    Press Enter to view all results
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="header-actions">
              <button className="header-btn desktop-only" title="My Account" onClick={() => alert('Account authentication dashboard is ready for launch.')}>
                <User size={22} />
              </button>
              <button className="header-btn" onClick={() => navigateTo('cart')} title="Shopping Cart">
                <ShoppingBag size={22} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
            </div>
          </div>

          {/* Categories Bottom Navigation Row */}
          <nav className="header-nav-row">
            <ul className="nav-links">
              <li>
                <button
                  className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                  onClick={() => navigateTo('home')}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'shop-plants' ? 'active' : ''}`}
                  onClick={() => navigateTo('shop-plants')}
                >
                  Plants
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'shop-seeds' ? 'active' : ''}`}
                  onClick={() => navigateTo('shop-seeds')}
                >
                  Seeds
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'shop-care' ? 'active' : ''}`}
                  onClick={() => navigateTo('shop-care')}
                >
                  Plant Care
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'shop-media' ? 'active' : ''}`}
                  onClick={() => navigateTo('shop-media')}
                >
                  Soils & Media
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'shop-growtab' ? 'active' : ''}`}
                  onClick={() => navigateTo('shop-growtab')}
                >
                  GrowTabs
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'gifting' ? 'active' : ''}`}
                  onClick={() => navigateTo('gifting')}
                >
                  Gifting
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
                  onClick={() => navigateTo('contact')}
                >
                  Locate Studio
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${currentPage.startsWith('support') ? 'active' : ''}`}
                  onClick={() => navigateTo('support-faq')}
                >
                  FAQ / Help
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <div className="logo flex-center" style={{ gap: '0.4rem', fontSize: '1.5rem' }}>
            <Leaf size={20} style={{ color: 'var(--primary-main)' }} />
            OUR<span>maali.</span>
          </div>
          <button className="header-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* Mobile Search Input */}
        <div className="mobile-search-wrapper" style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <div className="search-bar-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
          </div>
          {searchQuery && suggestions.length > 0 && (
            <div className="mobile-search-dropdown" style={{ marginTop: '0.5rem', background: '#FFF', borderRadius: '4px', border: '1px solid var(--border-color)', maxHeight: '200px', overflowY: 'auto' }}>
              {suggestions.map((p) => (
                <div key={p.id} onClick={() => handleProductSelect(p.id)} style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }}>
                  <img src={p.image} alt={p.name} style={{ width: '30px', height: '30px', objectFit: 'cover', borderRadius: '2px' }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{p.name}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>₹{p.mrp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <ul className="mobile-nav-links">
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('home')}
              style={{ fontWeight: currentPage === 'home' ? '700' : '400' }}
            >
              Home
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('shop-plants')}
              style={{ fontWeight: currentPage === 'shop-plants' ? '700' : '400' }}
            >
              Plants Collection
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('shop-seeds')}
              style={{ fontWeight: currentPage === 'shop-seeds' ? '700' : '400' }}
            >
              Seeds Catalog
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('shop-care')}
              style={{ fontWeight: currentPage === 'shop-care' ? '700' : '400' }}
            >
              Nutrition & Sprays
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('shop-media')}
              style={{ fontWeight: currentPage === 'shop-media' ? '700' : '400' }}
            >
              Organic Soils
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('shop-growtab')}
              style={{ fontWeight: currentPage === 'shop-growtab' ? '700' : '400' }}
            >
              GrowTab Tablets
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('gifting')}
              style={{ fontWeight: currentPage === 'gifting' ? '700' : '400' }}
            >
              Green Gifting
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('contact')}
              style={{ fontWeight: currentPage === 'contact' ? '700' : '400' }}
            >
              Locate Studio
            </button>
          </li>
          <li>
            <button
              className="mobile-nav-link"
              onClick={() => navigateTo('support-faq')}
              style={{ fontWeight: currentPage.startsWith('support') ? '700' : '400' }}
            >
              FAQ & Tracker
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};
