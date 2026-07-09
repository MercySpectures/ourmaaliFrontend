import React from 'react';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" style={{ paddingBottom: '0' }}>
      <div className="container footer-grid">
        {/* Brand & Newsletter Column */}
        <div className="footer-brand">
          <h2 className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)', fontSize: '2.1rem', letterSpacing: '-0.03em', color: '#FFF' }}>
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <path
                d="M12 2C6.5 7.5 6 14.5 12 21C17.5 14.5 18 7.5 12 2Z"
                fill="rgba(53, 238, 122, 0.05)"
                stroke="var(--primary-accent)"
                strokeWidth="2.2"
              />
              <path
                d="M12 9C9 12 9 17.5 12 21C15 17.5 15 12 12 9Z"
                fill="rgba(254, 208, 47, 0.1)"
                stroke="var(--highlight-yellow)"
                strokeWidth="1.5"
              />
              <path
                d="M12 21V15"
                stroke="var(--primary-accent)"
                strokeWidth="2.2"
              />
            </svg>
            <span className="logo-text">
              <span className="logo-our">our</span><span className="logo-maali" style={{ color: 'var(--primary-accent)' }}>maali</span><span className="logo-dot" style={{ color: 'var(--highlight-yellow)' }}>.</span>
            </span>
          </h2>
          <p style={{ fontSize: '0.82rem', opacity: 0.85, lineHeight: '1.7', marginBottom: '1.5rem' }}>
            100% natural, chemical-free plant nutrition and protection sprays — formulated for Indian home gardens in Indore, M.P.
          </p>

          {/* Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
            <a href="tel:+919752719475" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}>
              <Phone size={13} style={{ color: 'var(--highlight-yellow)', flexShrink: 0 }} />
              +91 97527 19475 &nbsp;/&nbsp; +91 93994 53286
            </a>
            <a href="mailto:ourmaali.support@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', textDecoration: 'none' }}>
              <Mail size={13} style={{ color: 'var(--highlight-yellow)', flexShrink: 0 }} />
              ourmaali.support@gmail.com
            </a>
            <a href="https://www.google.com/maps/search/Banganga+Main+Road+Indore" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', textDecoration: 'none' }}>
              <MapPin size={13} style={{ color: 'var(--highlight-yellow)', flexShrink: 0, marginTop: '2px' }} />
              Banganga Main Road, Indore (M.P)
            </a>
          </div>

          {/* Newsletter Input Box */}
          <div style={{ position: 'relative', marginBottom: '1.5rem', maxWidth: '280px' }}>
            <input
              type="email"
              placeholder="Enter email address"
              style={{
                width: '100%',
                backgroundColor: '#073425',
                border: '1px solid rgba(255,255,255,0.15)',
                padding: '0.75rem 3rem 0.75rem 1rem',
                borderRadius: '24px',
                color: '#BCCFC4',
                fontSize: '0.8rem',
                outline: 'none'
              }}
            />
            <button
              className="flex-center"
              style={{
                position: 'absolute',
                right: '4px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'var(--highlight-yellow)',
                color: 'var(--primary-deep)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
              title="Subscribe"
            >
              <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </div>

          {/* Social Icons Bar */}
          <div className="footer-socials" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <a href="https://instagram.com/ourmaali" target="_blank" rel="noopener noreferrer" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '36px', height: '36px', borderRadius: '50%', transition: 'transform 0.2s' }} title="Instagram — @ourmaali">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '36px', height: '36px', borderRadius: '50%' }} title="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '36px', height: '36px', borderRadius: '50%' }} title="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163c-.272-1.016-1.074-1.819-2.09-2.09C19.57 3.5 12 3.5 12 3.5s-7.57 0-9.408.572c-1.016.272-1.819 1.074-2.09 2.09C0 8.002 0 12 0 12s0 3.998.572 5.837c.272 1.016 1.074 1.819 2.09 2.09C4.43 20.5 12 20.5 12 20.5s7.57 0 9.408-.572c1.016-.272 1.819-1.074 2.09-2.09C24 15.998 24 12 24 12s0-3.998-.572-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', marginLeft: '0.25rem' }}>@ourmaali</span>
          </div>
        </div>

        {/* Column 2: Shop */}
        <div>
          <h3 className="footer-title">Shop</h3>
          <ul className="footer-links">
            <li><button onClick={() => navigateTo('shop-plants')} className="footer-link">Plants</button></li>
            <li><button onClick={() => navigateTo('shop-seeds')} className="footer-link">Seeds</button></li>
            <li><button onClick={() => navigateTo('shop-care')} className="footer-link">Plant Care</button></li>
            <li><button onClick={() => navigateTo('shop-media')} className="footer-link">Soils & Media</button></li>
            <li><button onClick={() => navigateTo('shop-growtab')} className="footer-link">GrowTabs</button></li>
            <li><button onClick={() => navigateTo('gifting')} className="footer-link">Green Gifting</button></li>
          </ul>
        </div>

        {/* Column 3: Plant Care */}
        <div>
          <h3 className="footer-title">Plant Care</h3>
          <ul className="footer-links">
            <li><button onClick={() => navigateTo('shop-care')} className="footer-link">Hari Pankh Spray</button></li>
            <li><button onClick={() => navigateTo('shop-care')} className="footer-link">Jad Poshan Nutrition</button></li>
            <li><button onClick={() => navigateTo('shop-care')} className="footer-link">Phool Shakti Booster</button></li>
            <li><button onClick={() => navigateTo('shop-care')} className="footer-link">Rakshak Protector</button></li>
            <li><button onClick={() => navigateTo('shop-growtab')} className="footer-link">GrowTab Organic Tabs</button></li>
          </ul>
        </div>

        {/* Column 4: Company */}
        <div>
          <h3 className="footer-title">Ourmaali</h3>
          <ul className="footer-links">
            <li><button onClick={() => navigateTo('contact')} className="footer-link">About Our Science</button></li>
            <li><button onClick={() => navigateTo('gifting')} className="footer-link">Green Gifting Studio</button></li>
            <li><button onClick={() => navigateTo('contact')} className="footer-link">Locate Potting Studio</button></li>
            <li><button onClick={() => navigateTo('support-care')} className="footer-link">Plant Care Guides</button></li>
            <li><a href="https://www.ourmaali.in" target="_blank" rel="noopener noreferrer" className="footer-link">www.ourmaali.in</a></li>
          </ul>
        </div>

        {/* Column 5: Support */}
        <div>
          <h3 className="footer-title">Support</h3>
          <ul className="footer-links">
            <li><a href="https://wa.me/919752719475" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp Support</a></li>
            <li><a href="tel:+919752719475" className="footer-link">Call: +91 97527 19475</a></li>
            <li><button onClick={() => navigateTo('support-track')} className="footer-link">Track Delivery</button></li>
            <li><button onClick={() => navigateTo('support-faq')} className="footer-link">FAQ</button></li>
            <li><button onClick={() => navigateTo('policies-shipping')} className="footer-link">Shipping & Returns</button></li>
            <li><button onClick={() => navigateTo('policies-privacy')} className="footer-link">Privacy Policy</button></li>
            <li><button onClick={() => navigateTo('policies-terms')} className="footer-link">Terms of Service</button></li>
          </ul>
        </div>
      </div>

      {/* T & C bottom link row */}
      <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem', paddingBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', color: '#728B7D', fontSize: '0.75rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigateTo('policies-terms')}>Terms & Conditions</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigateTo('policies-shipping')}>Shipping Policy</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigateTo('policies-privacy')}>Privacy Policy</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {/* Payment method badges */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.65rem', opacity: 0.7 }}>
            <span style={{ padding: '0.15rem 0.4rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px' }}>UPI</span>
            <span style={{ padding: '0.15rem 0.4rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px' }}>COD</span>
            <span style={{ padding: '0.15rem 0.4rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px' }}>GPay</span>
          </div>
          <p>© {new Date().getFullYear()} Ourmaali Earth Science. All rights reserved.</p>
        </div>
      </div>

      {/* Sliding Stickers Ticker marquee */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          backgroundColor: '#06291E',
          overflow: 'hidden',
          padding: '1.5rem 0',
          whiteSpace: 'nowrap',
          display: 'flex'
        }}
      >
        {[0, 1].map((trackIdx) => (
          <div key={trackIdx} className="sticker-marquee-content" style={{ display: 'inline-flex', animation: 'scrollLeft 30s linear infinite' }}>
            {[...Array(8)].map((_, idx) => {
              const colors = [
                { bg: '#FED02F', text: '#0B4C36' },
                { bg: '#E6E8E3', text: '#0B4C36' },
                { bg: '#ECCBE0', text: '#4A1E3E' },
                { bg: '#00B566', text: '#F4F8F5' },
              ];
              const messages = [
                { text: "PEOPLE GROW PLANTS • PLANTS GROW PEOPLE • ", icon: "sprout" },
                { text: "100% ORGANIC PLANT CARE • SAFE FOR PETS • ", icon: "leaf" },
                { text: "CLEAN GREEN & PET SAFE • CHEMICAL FREE • ", icon: "shield" },
                { text: "BORN IN INDORE • PURE POTTING WISDOM • ", icon: "tree" },
              ];
              const col = colors[idx % colors.length];
              const msg = messages[idx % messages.length];
              const pathId = `circlePath-${trackIdx}-${idx}`;

              const renderCenterIcon = (type: string) => {
                switch (type) {
                  case 'sprout':
                    return (
                      <g>
                        {/* Symmetrical Sprout */}
                        <path d="M50 68 V48" stroke={col.text} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                        <path d="M50 48 C42 40 32 43 35 51 C38 56 46 52 50 48 Z" fill={col.text} />
                        <path d="M50 48 C58 40 68 43 65 51 C62 56 54 52 50 48 Z" fill={col.text} />
                        <path d="M36 68 H64" stroke={col.text} strokeWidth="3" strokeLinecap="round" />
                      </g>
                    );
                  case 'leaf':
                    return (
                      <g>
                        {/* Centered Leaf */}
                        <path d="M50 28 C36 40 36 58 50 70 C64 58 64 40 50 28 Z" fill={col.text} opacity="0.15" />
                        <path d="M50 28 C36 40 36 58 50 70 C64 58 64 40 50 28 Z" stroke={col.text} strokeWidth="3" strokeLinejoin="round" fill="none" />
                        <path d="M50 70 V34" stroke={col.text} strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M50 44 L42 38 M50 54 L40 47 M50 44 L58 38 M50 54 L60 47" stroke={col.text} strokeWidth="2" strokeLinecap="round" />
                      </g>
                    );
                  case 'shield':
                    return (
                      <g>
                        {/* Centered Shield */}
                        <path d="M50 27 L35 32 V48 C35 58 41 65 50 68 C59 65 65 58 65 48 V32 L50 27 Z" fill={col.text} opacity="0.15" />
                        <path d="M50 27 L35 32 V48 C35 58 41 65 50 68 C59 65 65 58 65 48 V32 L50 27 Z" stroke={col.text} strokeWidth="3" strokeLinejoin="round" fill="none" />
                        <path d="M43 47 L48 52 L57 41" stroke={col.text} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </g>
                    );
                  case 'tree':
                  default:
                    return (
                      <g>
                        {/* Centered Pot & Plant */}
                        <path d="M42 58 L44 68 H56 L58 58 Z" fill={col.text} />
                        <path d="M38 58 H62" stroke={col.text} strokeWidth="3" strokeLinecap="round" />
                        <path d="M50 58 V38" stroke={col.text} strokeWidth="3" strokeLinecap="round" />
                        <path d="M50 46 C42 46 40 39 45 37 C50 35 50 41 50 46 Z" fill={col.text} />
                        <path d="M50 46 C58 46 60 39 55 37 C50 35 50 41 50 46 Z" fill={col.text} />
                      </g>
                    );
                }
              };

              return (
                <svg
                  key={idx}
                  viewBox="0 0 100 100"
                  style={{
                    width: '110px',
                    height: '110px',
                    flexShrink: 0,
                    margin: '0 1rem', // Compressed visual distance
                    animation: idx % 2 === 0 ? 'spin-clockwise 15s linear infinite' : 'spin-counter-clockwise 15s linear infinite',
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))',
                    cursor: 'pointer'
                  }}
                >
                  <defs>
                    <path id={pathId} d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  </defs>
                  <circle cx="50" cy="50" r="46" fill={col.bg} />
                  {renderCenterIcon(msg.icon)}
                  <text fontWeight="900" fill={col.text} style={{ fontSize: '8.5px', fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '0.6px' }}>
                    <textPath href={`#${pathId}`} startOffset="0%">
                      {msg.text}
                    </textPath>
                  </text>
                </svg>
              );
            })}
          </div>
        ))}
      </div>
    </footer>
  );
};
