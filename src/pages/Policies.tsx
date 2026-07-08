import React, { useState, useEffect } from 'react';
import { Shield, FileText, Truck, ChevronRight } from 'lucide-react';

interface PoliciesProps {
  initialTab?: 'privacy' | 'terms' | 'shipping';
}

export const Policies: React.FC<PoliciesProps> = ({ initialTab = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'shipping'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const sectionStyle: React.CSSProperties = {
    marginBottom: '2rem',
    padding: '1.5rem',
    borderRadius: '8px',
    backgroundColor: '#FFF',
    border: '1px solid var(--border-color)'
  };

  const headingStyle: React.CSSProperties = {
    fontSize: '1rem',
    fontWeight: 800,
    color: 'var(--primary-deep)',
    marginBottom: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const bodyStyle: React.CSSProperties = {
    fontSize: '0.85rem',
    lineHeight: '1.75',
    color: 'var(--text-muted)'
  };

  const tabs = [
    { id: 'privacy' as const, icon: <Shield size={16} />, label: 'Privacy Policy' },
    { id: 'terms' as const, icon: <FileText size={16} />, label: 'Terms & Conditions' },
    { id: 'shipping' as const, icon: <Truck size={16} />, label: 'Shipping & Returns' },
  ];

  return (
    <div className="section-padding container" style={{ minHeight: '60vh', marginTop: '2rem' }}>
      <div className="section-title-wrap text-center" style={{ marginBottom: '2rem' }}>
        <span className="badge" style={{ backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)', marginBottom: '0.5rem', display: 'inline-block' }}>Legal & Details</span>
        <h1 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Store Policies</h1>
      </div>

      {/* Sidebar-style layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2rem', alignItems: 'start' }} className="policies-layout-grid">
        {/* Left sidebar nav */}
        <div style={{
          backgroundColor: '#FFF',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          position: 'sticky',
          top: '100px'
        }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '1rem 1.25rem',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: activeTab === tab.id ? 700 : 500,
                color: activeTab === tab.id ? 'var(--primary-deep)' : 'var(--text-muted)',
                backgroundColor: activeTab === tab.id ? 'var(--bg-soft)' : 'transparent',
                borderLeft: activeTab === tab.id ? '3px solid var(--primary-main)' : '3px solid transparent',
                borderBottom: '1px solid var(--border-color)',
                transition: 'all 0.2s ease'
              }}
            >
              {tab.icon}
              <span style={{ flex: 1 }}>{tab.label}</span>
              {activeTab === tab.id && <ChevronRight size={14} style={{ color: 'var(--primary-main)' }} />}
            </button>
          ))}
        </div>

        {/* Right content */}
        <div>
          {activeTab === 'privacy' && (
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-deep)', marginBottom: '0.5rem' }}>Privacy Policy</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>Last updated: July 8, 2026</p>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>01</span> Information We Collect</h3>
                <p style={bodyStyle}>
                  When you purchase items from our store, as part of the buying and selling process, we collect the personal information you give us, such as your name, delivery address, phone number, and email address. When you browse our store, we also automatically receive your computer's internet protocol (IP) address.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>02</span> Consent</h3>
                <p style={bodyStyle}>
                  When you provide us with personal information to complete a transaction, verify your payment card, place an order, or arrange for a delivery, we imply that you consent to our collecting it and using it for that specific reason only. If we ask for your personal information for a secondary reason, like marketing, we will either ask you directly for your expressed consent, or provide you with an opportunity to say no.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>03</span> Payment & Data Security</h3>
                <p style={bodyStyle}>
                  To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered, or destroyed. All client checkout data is encrypted and handled through secure channels. We do not store any credit card or UPI payment information on our servers.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>04</span> Third-Party Services</h3>
                <p style={bodyStyle}>
                  In general, the third-party providers used by us will only collect, use, and disclose your information to the extent necessary to allow them to perform the services they provide to us. We use trusted delivery logistics and payment gateway partners who comply with Indian data protection regulations.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-deep)', marginBottom: '0.5rem' }}>Terms & Conditions</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>Effective Date: July 8, 2026</p>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>01</span> Online Store Terms</h3>
                <p style={bodyStyle}>
                  By agreeing to these Terms, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose, nor may you violate any laws in your jurisdiction. A breach or violation of any of the Terms will result in an immediate termination of your access.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>02</span> Modifications to Prices & Products</h3>
                <p style={bodyStyle}>
                  Prices for our products (such as Hari Pankh, GrowTabs, and potting media) are subject to change without notice. We reserve the right at any time to modify or discontinue any product or service without notice. We shall not be liable to you or to any third-party for any modification, price change, suspension, or discontinuance.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>03</span> Accuracy of Billing & Account Info</h3>
                <p style={bodyStyle}>
                  We reserve the right to refuse any order you place with us. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store, particularly delivery addresses within Indore and other eligible shipping destinations. Inaccurate delivery addresses may result in delays.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>04</span> Governing Law</h3>
                <p style={bodyStyle}>
                  These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-deep)', marginBottom: '0.5rem' }}>Shipping & Return Policy</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>Your plants deserve safe, stress-free transit.</p>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>01</span> Delivery Rates & Free Shipping</h3>
                <p style={bodyStyle}>
                  All orders of <strong>₹999 and above</strong> qualify for free shipping across India. A flat shipping fee of <strong>₹99</strong> applies to orders under ₹999. We partner with trusted express courier services to ensure safe transit of all liquid formulas, soil mixes, and live plants.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>02</span> Same-Day Indore Deliveries</h3>
                <p style={bodyStyle}>
                  For orders placed in <strong>Indore</strong> before <strong>2:00 PM</strong>, we deliver on the same day via our specialized local logistics partners to ensure plants remain fresh and hydrated. National orders are dispatched via reliable express couriers and arrive in 3-5 business days.
                </p>
              </div>

              <div style={sectionStyle}>
                <h3 style={headingStyle}><span style={{ color: 'var(--primary-main)' }}>03</span> Returns & Plant Guarantees</h3>
                <p style={bodyStyle}>
                  Because plants are live products, we do not accept returns on live indoor plants. However, if your plant arrives damaged or wilted due to shipping transit, notify us within <strong>48 hours</strong> at <strong>maaliearth@gmail.com</strong> or via call/WhatsApp at <strong>+91-9755550866</strong> with photos, and we will dispatch a replacement immediately at no extra charge.
                </p>
              </div>

              {/* Quick info banner */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                marginTop: '1rem'
              }} className="featured-grid">
                <div style={{ padding: '1.5rem', textAlign: 'center', borderRadius: '8px', backgroundColor: '#FFF', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>🚚</span>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-deep)' }}>Free over ₹999</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Pan-India delivery</p>
                </div>
                <div style={{ padding: '1.5rem', textAlign: 'center', borderRadius: '8px', backgroundColor: '#FFF', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>⚡</span>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-deep)' }}>Same-Day Indore</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Order before 2 PM</p>
                </div>
                <div style={{ padding: '1.5rem', textAlign: 'center', borderRadius: '8px', backgroundColor: '#FFF', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>🔄</span>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-deep)' }}>48hr Replacement</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Damaged plant guarantee</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
