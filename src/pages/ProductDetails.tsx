import React, { useState, useMemo } from 'react';
import { ArrowLeft, Check, Plus, Minus, HelpCircle, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailsProps {
  productId: string;
  setSelectedProductId: (id: string | null) => void;
  setCurrentPage: (page: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productId,
  setSelectedProductId,
  setCurrentPage,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'how-to-use' | 'ingredients' | 'care'>('benefits');

  const product = useMemo(() => {
    return products.find((p) => p.id === productId);
  }, [productId]);

  // Adjust quantity
  const handleQtyChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      setQuantity((q) => q + 1);
    } else {
      setQuantity((q) => (q > 1 ? q - 1 : 1));
    }
  };

  // Switch product detail view and scroll top
  const handleRelatedClick = (id: string) => {
    setSelectedProductId(id);
    setQuantity(1);
    setActiveTab('benefits');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find related products in the same category
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="container section-padding text-center">
        <h2>Product Not Found</h2>
        <button className="btn btn-secondary" style={{ marginTop: '1.5rem' }} onClick={() => setCurrentPage('shop')}>
          Back to Shop Care
        </button>
      </div>
    );
  }

  // Determine what tabs should display based on product features
  const hasIngredients = product.ingredients && product.ingredients.length > 0;
  const hasCare = !!product.careInstructions;

  return (
    <div className="section-padding" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        {/* Back Link */}
        <button className="details-back-link" onClick={() => setCurrentPage('shop')}>
          <ArrowLeft size={16} /> Back to Catalog
        </button>

        {/* Details Layout */}
        <div className="details-grid">
          {/* Gallery Column */}
          <div className="details-gallery">
            <div className="details-img-wrap">
              <img src={product.image} alt={product.name} className="details-img" />
            </div>
          </div>

          {/* Info Column */}
          <div className="details-info">
            <span className="details-category">{product.categoryLabel}</span>
            <h1 className="details-title">{product.name}</h1>
            <p className="details-pack">{product.packSize}</p>

            <div className="details-price-row">
              <span className="details-price">₹{product.mrp}</span>
              <span className="badge">100% Organic</span>
            </div>

            <p className="details-desc">{product.description}</p>

            {/* Qty & Add to Cart */}
            <div className="details-action-row">
              <div className="qty-counter">
                <button className="qty-btn flex-center" onClick={() => handleQtyChange('dec')}>
                  <Minus size={14} />
                </button>
                <span className="qty-val">{quantity}</span>
                <button className="qty-btn flex-center" onClick={() => handleQtyChange('inc')}>
                  <Plus size={14} />
                </button>
              </div>

              <button
                className="btn btn-primary"
                style={{ flexGrow: 1, justifyContent: 'center' }}
                onClick={() => onAddToCart(product, quantity)}
              >
                Add {quantity} to Cart (₹{product.mrp * quantity})
              </button>
            </div>

            {/* Trust tags row */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              marginTop: '1.25rem',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '1.25rem',
              flexWrap: 'wrap'
            }}>
              <span>🛡️ Pet & Kid Safe</span>
              <span>🌿 Chemical-Free</span>
              <span>📍 Made in Indore</span>
            </div>

            {/* Pincode eligibility check */}
            <div style={{
              margin: '1.5rem 0',
              padding: '1.25rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-soft)',
              textAlign: 'left'
            }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-deep)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Check Indore Same-Day Delivery</h4>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Enter 6-digit Pincode"
                  maxLength={6}
                  id="pincode-check-input"
                  style={{
                    padding: '0.5rem 0.75rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    backgroundColor: '#FFF',
                    flexGrow: 1
                  }}
                />
                <button
                  onClick={() => {
                    const val = (document.getElementById('pincode-check-input') as HTMLInputElement)?.value;
                    const resEl = document.getElementById('pincode-check-result');
                    if (resEl) {
                      if (/^452\d{3}$/.test(val)) {
                        resEl.innerHTML = '🟢 <strong>Same-Day Delivery!</strong> Eligible for local Indore dispatch. Order before 2:00 PM.';
                        resEl.style.color = 'var(--primary-deep)';
                      } else if (/^\d{6}$/.test(val)) {
                        resEl.innerHTML = '🚚 <strong>Standard Delivery:</strong> Ships from Indore studio. Arrives in 3-5 days.';
                        resEl.style.color = 'var(--text-muted)';
                      } else {
                        resEl.innerHTML = '❌ Please enter a valid 6-digit Pincode.';
                        resEl.style.color = '#CD5C5C';
                      }
                    }
                  }}
                  className="product-add-action-btn"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  Verify
                </button>
              </div>
              <p id="pincode-check-result" style={{ fontSize: '0.7rem', marginTop: '0.5rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>
                Enter pincode to check local Indore same-day dispatch eligibility.
              </p>
            </div>

            {/* Tabs Header */}
            <div className="tabs-header">
              <button
                className={`tab-btn ${activeTab === 'benefits' ? 'active' : ''}`}
                onClick={() => setActiveTab('benefits')}
              >
                Benefits
              </button>
              <button
                className={`tab-btn ${activeTab === 'how-to-use' ? 'active' : ''}`}
                onClick={() => setActiveTab('how-to-use')}
              >
                How to Use
              </button>
              {hasIngredients && (
                <button
                  className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ingredients')}
                >
                  Ingredients
                </button>
              )}
              {hasCare && (
                <button
                  className={`tab-btn ${activeTab === 'care' ? 'active' : ''}`}
                  onClick={() => setActiveTab('care')}
                >
                  Care Guide
                </button>
              )}
            </div>

            {/* Tabs Content */}
            <div className="tab-content">
              {activeTab === 'benefits' && (
                <ul className="tab-list">
                  {product.benefits.map((benefit, index) => (
                    <li className="tab-list-item" key={index}>
                      <Check size={16} style={{ color: 'var(--primary-main)', marginTop: '4px' }} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'how-to-use' && (
                <div className="tab-list-item">
                  <HelpCircle size={18} style={{ color: 'var(--primary-main)', marginTop: '4px' }} />
                  <p>{product.howToUse}</p>
                </div>
              )}

              {activeTab === 'ingredients' && hasIngredients && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {product.ingredients?.map((ing, idx) => (
                    <span
                      key={idx}
                      className="filter-btn active"
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', background: 'rgba(46, 111, 64, 0.08)', color: 'var(--primary-deep)', border: '1px solid var(--border-color)', cursor: 'default' }}
                    >
                      🧪 {ing}
                    </span>
                  ))}
                </div>
              )}

              {activeTab === 'care' && hasCare && (
                <div className="tab-list-item">
                  <ShieldCheck size={18} style={{ color: 'var(--primary-main)', marginTop: '4px' }} />
                  <p>{product.careInstructions}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Happy Customers / Farmers Carousel */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem', paddingBottom: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary-deep)', textAlign: 'center' }}>
            Happy Farmers
          </h2>
          <div className="happy-farmers-carousel">
            <div className="farmer-card">
              <img src="/images/happy_farmer_1.png" alt="Happy Farmer" />
            </div>
            <div className="farmer-card">
              <img src="/images/happy_farmer_2.png" alt="Happy Farmer" />
            </div>
            <div className="farmer-card">
              <img src="/images/happy_farmer_3.png" alt="Happy Farmer" />
            </div>
            <div className="farmer-card">
              <img src="/images/happy_farmer_4.png" alt="Happy Farmer" />
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--primary-deep)' }}>
              Related Products
            </h2>
            <div className="featured-grid">
              {relatedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onViewDetails={handleRelatedClick}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
