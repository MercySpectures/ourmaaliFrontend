import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowLeft, Truck } from 'lucide-react';


interface CartProps {
  setCurrentPage: (page: string) => void;
}

export const Cart: React.FC<CartProps> = ({ setCurrentPage }) => {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  const shippingFee = cartTotal >= 999 || cartTotal === 0 ? 0 : 99;
  const freeShippingThreshold = 999;
  const remainsForFreeShipping = freeShippingThreshold - cartTotal;

  if (cart.length === 0) {
    return (
      <div className="container section-padding">
        <div className="empty-cart-view flex-center" style={{ flexDirection: 'column' }}>
          <ShoppingBag size={80} style={{ strokeWidth: 1 }} />
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-deep)', marginTop: '1rem' }}>
            Your Cart is Empty
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '2rem' }}>
            Looks like you haven't added any plant care items yet.
          </p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('shop')}>
            Browse Products <ArrowLeft size={16} style={{ transform: 'rotate(180deg)' }} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding" style={{ paddingTop: '3rem' }}>
      <div className="container">
        <h1 style={{ fontSize: '2.8rem', color: 'var(--primary-deep)', marginBottom: '2.5rem' }}>
          Shopping Cart ({cartCount})
        </h1>

        <div className="cart-page-grid">
          {/* Items List */}
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.product.id} className="cart-page-item">
                <div className="cart-item-img-wrap">
                  <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                </div>

                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <p className="cart-item-pack">{item.product.packSize}</p>
                  <p className="cart-item-price">₹{item.product.mrp}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="qty-counter">
                    <button
                      className="qty-btn flex-center"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty-val">{item.quantity}</span>
                    <button
                      className="qty-btn flex-center"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <span className="product-price" style={{ minWidth: '80px', textAlign: 'right' }}>
                    ₹{item.product.mrp * item.quantity}
                  </span>

                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.product.id)}
                    title="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            <button
              className="btn btn-secondary"
              style={{ alignSelf: 'flex-start', marginTop: '1rem' }}
              onClick={() => setCurrentPage('shop')}
            >
              <ArrowLeft size={16} /> Continue Shopping
            </button>
          </div>

          {/* Cart Summary Card */}
          <div className="cart-summary-card">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
            </div>

            {/* Free Shipping Progress Bar */}
            <div style={{ margin: '1.25rem 0 0.75rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.35rem', fontWeight: 700 }}>
                <span style={{ color: 'var(--primary-deep)' }}>Free Delivery Progress</span>
                <span style={{ color: 'var(--primary-main)' }}>{Math.min((cartTotal / freeShippingThreshold) * 100, 100).toFixed(0)}%</span>
              </div>
              <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min((cartTotal / freeShippingThreshold) * 100, 100)}%`, height: '100%', backgroundColor: 'var(--primary-main)', borderRadius: '3px', transition: 'width 0.4s ease' }} />
              </div>
            </div>

            {/* Free Shipping Banner */}
            {shippingFee > 0 ? (
              <div className="summary-shipping-banner">
                <Truck size={18} style={{ color: 'var(--primary-main)', flexShrink: 0 }} />
                <span style={{ textAlign: 'left' }}>
                  Add <strong>₹{remainsForFreeShipping}</strong> more to qualify for <strong>FREE Delivery</strong>.
                </span>
              </div>
            ) : (
              <div className="summary-shipping-banner" style={{ backgroundColor: 'rgba(0, 181, 102, 0.08)', borderStyle: 'solid' }}>
                <Truck size={18} style={{ color: 'var(--primary-deep)', flexShrink: 0 }} />
                <span style={{ textAlign: 'left' }}>🎉 Your order qualifies for <strong>FREE Delivery</strong>!</span>
              </div>
            )}

            {/* Gift Box Cross-Sell Promotion */}
            {!cart.some(item => item.product.id.startsWith('gift-box-')) && (
              <div style={{
                marginTop: '1.25rem',
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                border: '1px dashed #E29B4D',
                backgroundColor: 'rgba(226, 155, 77, 0.05)',
                display: 'flex',
                gap: '0.65rem',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>🎁</span>
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-deep)', margin: 0 }}>Sending as a Gift?</h4>
                  <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', margin: '0.15rem 0' }}>Upgrade to custom wraps and written greeting cards!</p>
                  <button onClick={() => setCurrentPage('gifting')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--primary-main)', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}>
                    Configure Gift Box
                  </button>
                </div>
              </div>
            )}

            <div className="summary-row total" style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1.5px dashed var(--border-color)' }}>
              <span>Total Price</span>
              <span>₹{cartTotal + shippingFee}</span>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }}
              onClick={() => setCurrentPage('checkout')}
            >
              Proceed to Checkout
            </button>

            {/* Trust and Safety Badges */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginTop: '1.75rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1.25rem',
              textAlign: 'center',
              fontSize: '0.7rem',
              color: 'var(--text-muted)'
            }}>
              <div>
                <span style={{ fontSize: '1.15rem', display: 'block', marginBottom: '0.2rem' }}>🛡️</span>
                <strong style={{ color: 'var(--primary-deep)' }}>Secure Checkout</strong>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>SSL Encrypted Payment</p>
              </div>
              <div>
                <span style={{ fontSize: '1.15rem', display: 'block', marginBottom: '0.2rem' }}>🚚</span>
                <strong style={{ color: 'var(--primary-deep)' }}>Safe Transit</strong>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>100% Replacement Guarantee</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
