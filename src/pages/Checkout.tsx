import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle2, ArrowLeft, Landmark, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutProps {
  setCurrentPage: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ setCurrentPage }) => {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    colony: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  const shippingFee = cartTotal >= 999 ? 0 : 99;
  const orderTotal = cartTotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentSelect = (method: string) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  const triggerConfetti = () => {
    // Standard confetti shower
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#2E6F40', '#88B04B', '#D4A373']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#2E6F40', '#88B04B', '#D4A373']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.paymentMethod === 'upi') {
      setShowUpiModal(true);
    } else {
      setStep('success');
      triggerConfetti();
    }
  };

  const handleUpiSuccess = () => {
    setShowUpiModal(false);
    setStep('success');
    triggerConfetti();
  };

  const handleBackToShop = () => {
    clearCart();
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (step === 'success') {
    const mockOrderNo = 'MAALI-' + Math.floor(100000 + Math.random() * 900000);
    return (
      <div className="container">
        <div className="success-container">
          <div className="success-icon-wrap flex-center">
            <CheckCircle2 size={44} />
          </div>
          <h1 className="success-title">Order Placed!</h1>
          <p className="success-desc">
            Thank you for shopping with Ourmaali. Your organic plant care solutions are on their way.
          </p>

          <div className="success-details-card">
            <div className="success-detail-row">
              <span style={{ color: 'var(--text-muted)' }}>Order ID</span>
              <strong style={{ fontFamily: 'monospace', fontSize: '1rem' }}>{mockOrderNo}</strong>
            </div>
            <div className="success-detail-row">
              <span style={{ color: 'var(--text-muted)' }}>Customer Name</span>
              <span>{formData.fullName}</span>
            </div>
            <div className="success-detail-row">
              <span style={{ color: 'var(--text-muted)' }}>Delivery Address</span>
              <span style={{ textAlign: 'right', maxWidth: '60%' }}>
                {formData.address}, {formData.colony}, Indore, MP ({formData.pincode})
              </span>
            </div>
            <div className="success-detail-row">
              <span style={{ color: 'var(--text-muted)' }}>Payment Mode</span>
              <span>{formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI (Mock Payment)'}</span>
            </div>
            <div className="success-detail-row last">
              <span>Amount Paid</span>
              <span>₹{orderTotal}</span>
            </div>
          </div>

          <button className="btn btn-primary" onClick={handleBackToShop}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding" style={{ paddingTop: '3rem' }}>
      <div className="container">
        {/* Step Header */}
        <div className="checkout-steps">
          <div className="checkout-step active">
            <span className="checkout-step-num flex-center">1</span>
            <span>Billing & Delivery</span>
          </div>
          <div className="checkout-step">
            <span className="checkout-step-num flex-center">2</span>
            <span>Confirmation</span>
          </div>
        </div>

        <button className="details-back-link" onClick={() => setCurrentPage('cart')} style={{ marginBottom: '2rem' }}>
          <ArrowLeft size={16} /> Back to Cart
        </button>

        <div className="checkout-grid">
          {/* Checkout Form */}
          <form className="checkout-form-container" onSubmit={handleSubmit}>
            <h2 className="checkout-form-title">Delivery Details</h2>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className="form-control"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="e.g. Rahul Sharma"
              />
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@gmail.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  className="form-control"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Flat / House No. / Street Address</label>
              <input
                type="text"
                id="address"
                name="address"
                className="form-control"
                required
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Building name, Street Address"
              />
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="colony">Area / Colony / Landmark</label>
                <input
                  type="text"
                  id="colony"
                  name="colony"
                  className="form-control"
                  required
                  value={formData.colony}
                  onChange={handleInputChange}
                  placeholder="Landmark, Area name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="pincode">Pincode</label>
                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  className="form-control"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder="6-digit PIN code"
                />
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label>City</label>
                <input type="text" className="form-control" value="Indore" disabled style={{ opacity: 0.7 }} />
              </div>
              <div className="form-group">
                <label>State</label>
                <input type="text" className="form-control" value="Madhya Pradesh" disabled style={{ opacity: 0.7 }} />
              </div>
            </div>

            <h2 className="checkout-form-title" style={{ marginTop: '2.5rem' }}>Payment Method</h2>
            <div className="payment-options">
              <div
                className={`payment-option-card ${formData.paymentMethod === 'cod' ? 'active' : ''}`}
                onClick={() => handlePaymentSelect('cod')}
              >
                <input
                  type="radio"
                  name="payment"
                  className="payment-radio"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={() => {}}
                />
                <Truck size={24} style={{ color: 'var(--primary-main)' }} />
                <div className="payment-option-details">
                  <h4>Cash on Delivery (COD)</h4>
                  <p>Pay cash when we deliver to your doorstep in Indore.</p>
                </div>
              </div>

              <div
                className={`payment-option-card ${formData.paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => handlePaymentSelect('upi')}
              >
                <input
                  type="radio"
                  name="payment"
                  className="payment-radio"
                  checked={formData.paymentMethod === 'upi'}
                  onChange={() => {}}
                />
                <Landmark size={24} style={{ color: 'var(--primary-main)' }} />
                <div className="payment-option-details">
                  <h4>UPI (GPay / PhonePe / Paytm)</h4>
                  <p>Mock digital payment simulation via UPI QR.</p>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Confirm Order (₹{orderTotal})
            </button>
          </form>

          {/* Side Review Summary */}
          <div className="checkout-order-summary">
            <h3 className="summary-title">Review Order</h3>

            {cart.map((item) => (
              <div key={item.product.id} className="checkout-summary-item">
                <div className="checkout-summary-name">
                  <p style={{ fontWeight: '500' }}>{item.product.name}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Qty: {item.quantity} • {item.product.packSize}
                  </p>
                </div>
                <span>₹{item.product.mrp * item.quantity}</span>
              </div>
            ))}

            <div className="summary-row" style={{ marginTop: '1.5rem' }}>
              <span>Items Total</span>
              <span>₹{cartTotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
            </div>

            <div className="summary-row total">
              <span>Order Total</span>
              <span>₹{orderTotal}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mock UPI QR Overlay Modal */}
      {showUpiModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(11, 76, 54, 0.6)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div style={{
            backgroundColor: '#FFF',
            padding: '2.5rem',
            borderRadius: '16px',
            maxWidth: '400px',
            width: '90%',
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{ color: 'var(--primary-deep)', fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Scan to Pay (Demo)</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Scan this QR using Google Pay, PhonePe, or Paytm to simulate payment.
            </p>

            {/* Simulated QR Code SVG */}
            <div style={{
              margin: '0 auto 1.5rem auto',
              width: '180px',
              height: '180px',
              padding: '10px',
              border: '2px solid var(--primary-deep)',
              borderRadius: '8px',
              backgroundColor: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="150" height="150" viewBox="0 0 100 100" style={{ shapeRendering: 'crispEdges' }}>
                <path d="M0,0 h30 v10 h-20 v20 h-10 z" fill="var(--primary-deep)" />
                <path d="M70,0 h30 v30 h-10 v-20 h-20 z" fill="var(--primary-deep)" />
                <path d="M0,70 h10 v20 h-10 v-20 z" fill="var(--primary-deep)" />
                <path d="M0,90 h30 v10 h-30 v-10 z" fill="var(--primary-deep)" />
                <path d="M90,70 h10 v20 h-10 z" fill="var(--primary-deep)" />
                <path d="M70,90 h30 v10 h-30 z" fill="var(--primary-deep)" />
                <rect x="15" y="15" width="20" height="20" fill="var(--primary-deep)" />
                <rect x="20" y="20" width="10" height="10" fill="#FFF" />
                <rect x="65" y="15" width="20" height="20" fill="var(--primary-deep)" />
                <rect x="70" y="20" width="10" height="10" fill="#FFF" />
                <rect x="15" y="65" width="20" height="20" fill="var(--primary-deep)" />
                <rect x="20" y="70" width="10" height="10" fill="#FFF" />
                <rect x="45" y="45" width="10" height="10" fill="var(--primary-deep)" />
                <rect x="45" y="15" width="10" height="10" fill="var(--primary-deep)" />
                <rect x="65" y="45" width="10" height="10" fill="var(--primary-deep)" />
                <rect x="45" y="65" width="10" height="10" fill="var(--primary-deep)" />
                <rect x="15" y="45" width="10" height="10" fill="var(--primary-deep)" />
                <rect x="75" y="45" width="10" height="10" fill="var(--primary-deep)" />
              </svg>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button type="button" className="btn btn-primary" onClick={handleUpiSuccess} style={{ width: '100%', justifyContent: 'center' }}>
                Simulate UPI Payment Success
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowUpiModal(false)} style={{ width: '100%', justifyContent: 'center' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
