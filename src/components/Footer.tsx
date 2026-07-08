import { Leaf, ArrowRight } from 'lucide-react';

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
          <h2 className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Leaf size={28} style={{ color: 'var(--primary-accent)' }} />
            OUR<span>maali.</span>
          </h2>
          <p style={{ fontSize: '0.8rem', opacity: 0.85, lineHeight: '1.6', marginBottom: '1.25rem' }}>
            100% natural, chemical-free plant nutrition and protection sprays formulated for Indian home gardens.
          </p>
          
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
          <div className="footer-socials" style={{ display: 'flex', gap: '0.75rem' }}>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '32px', height: '32px', borderRadius: '50%' }} title="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
            <a href="https://instagram.com/ourmaali" target="_blank" rel="noopener noreferrer" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '32px', height: '32px', borderRadius: '50%' }} title="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '32px', height: '32px', borderRadius: '50%' }} title="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163c-.272-1.016-1.074-1.819-2.09-2.09C19.57 3.5 12 3.5 12 3.5s-7.57 0-9.408.572c-1.016.272-1.819 1.074-2.09 2.09C0 8.002 0 12 0 12s0 3.998.572 5.837c.272 1.016 1.074 1.819 2.09 2.09C4.43 20.5 12 20.5 12 20.5s7.57 0 9.408-.572c1.016-.272 1.819-1.074 2.09-2.09C24 15.998 24 12 24 12s0-3.998-.572-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '32px', height: '32px', borderRadius: '50%' }} title="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" className="footer-social-icon flex-center" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', width: '32px', height: '32px', borderRadius: '50%' }} title="Twitter X">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Shop Seeds */}
        <div>
          <h3 className="footer-title">Seeds range</h3>
          <ul className="footer-links">
            <li><button onClick={() => navigateTo('shop-seeds')} className="footer-link">Vegetable Seeds</button></li>
            <li><button onClick={() => navigateTo('shop-seeds')} className="footer-link">Flowering Seeds</button></li>
            <li><button onClick={() => navigateTo('shop-seeds')} className="footer-link">Herb Seeds</button></li>
            <li><button onClick={() => navigateTo('shop-seeds')} className="footer-link">Kitchen Garden kits</button></li>
          </ul>
        </div>

        {/* Column 3: Plant Care products */}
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

        {/* Column 4: Company links */}
        <div>
          <h3 className="footer-title">Ourmaali</h3>
          <ul className="footer-links">
            <li><button onClick={() => navigateTo('contact')} className="footer-link">About Our Science</button></li>
            <li><button onClick={() => navigateTo('gifting')} className="footer-link">Green Gifting Studio</button></li>
            <li><button onClick={() => navigateTo('contact')} className="footer-link">Locate potting studio</button></li>
            <li><button onClick={() => navigateTo('support-care')} className="footer-link">Plant Care Guides</button></li>
          </ul>
        </div>

        {/* Column 5: Support links */}
        <div>
          <h3 className="footer-title">Support</h3>
          <ul className="footer-links">
            <li><a href="https://wa.me/919755550866" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp Support</a></li>
            <li><button onClick={() => navigateTo('support-track')} className="footer-link">Track Delivery</button></li>
            <li><button onClick={() => navigateTo('policies-privacy')} className="footer-link">Privacy Policy</button></li>
            <li><button onClick={() => navigateTo('policies-shipping')} className="footer-link">Shipping & Returns</button></li>
            <li><button onClick={() => navigateTo('policies-terms')} className="footer-link">Terms of Service</button></li>
          </ul>
        </div>
      </div>

      {/* T & C bottom link row */}
      <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem', paddingBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', color: '#728B7D', fontSize: '0.75rem', alignItems: 'center' }}>
        <div>
          <span style={{ marginRight: '1rem', cursor: 'pointer' }} onClick={() => navigateTo('policies-terms')}>Terms & Conditions</span>
          <span style={{ marginRight: '1rem', cursor: 'pointer' }} onClick={() => navigateTo('policies-shipping')}>Shipping Policy</span>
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
          padding: '1.25rem 0',
          whiteSpace: 'nowrap',
          display: 'flex'
        }}
      >
        <div className="sticker-marquee-content" style={{ display: 'inline-flex', gap: '3rem', animation: 'marquee-scroll 25s linear infinite' }}>
          {[...Array(10)].map((_, idx) => {
            const colors = [
              { bg: '#FED02F', text: '#0B4C36' },
              { bg: '#E6E8E3', text: '#0B4C36' },
              { bg: '#ECCBE0', text: '#4A1E3E' },
              { bg: '#00B566', text: '#F4F8F5' },
            ];
            const messages = [
              { top: 'people', mid: 'grow plants', emoji: '🌱', bottom1: 'plants', bottom2: 'grow people' },
              { top: '100%', mid: 'natural', emoji: '🍃', bottom1: 'no', bottom2: 'chemicals' },
              { top: 'made in', mid: 'indore', emoji: '🇮🇳', bottom1: 'with', bottom2: 'love' },
              { top: 'free', mid: 'delivery', emoji: '🚚', bottom1: 'above', bottom2: '₹999' },
              { top: 'same', mid: 'day', emoji: '⚡', bottom1: 'indore', bottom2: 'delivery' },
            ];
            const col = colors[idx % colors.length];
            const msg = messages[idx % messages.length];
            return (
              <div
                key={idx}
                className="flex-center footer-sticker-circle"
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  backgroundColor: col.bg,
                  color: col.text,
                  flexDirection: 'column',
                  padding: '0.5rem',
                  fontSize: '0.55rem',
                  fontWeight: 900,
                  textAlign: 'center',
                  lineHeight: '1.2',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.02em',
                  flexShrink: 0,
                  animation: idx % 2 === 0 ? 'spin-clockwise 20s linear infinite' : 'spin-counter-clockwise 20s linear infinite'
                }}
              >
                <span>{msg.top}</span>
                <span>{msg.mid}</span>
                <span style={{ fontSize: '0.75rem', margin: '0.05rem 0' }}>{msg.emoji}</span>
                <span>{msg.bottom1}</span>
                <span>{msg.bottom2}</span>
              </div>
            );
          })}
        </div>
        <div className="sticker-marquee-content" style={{ display: 'inline-flex', gap: '3rem', animation: 'marquee-scroll 25s linear infinite' }}>
          {[...Array(10)].map((_, idx) => {
            const colors = [
              { bg: '#FED02F', text: '#0B4C36' },
              { bg: '#E6E8E3', text: '#0B4C36' },
              { bg: '#ECCBE0', text: '#4A1E3E' },
              { bg: '#00B566', text: '#F4F8F5' },
            ];
            const messages = [
              { top: 'people', mid: 'grow plants', emoji: '🌱', bottom1: 'plants', bottom2: 'grow people' },
              { top: '100%', mid: 'natural', emoji: '🍃', bottom1: 'no', bottom2: 'chemicals' },
              { top: 'made in', mid: 'indore', emoji: '🇮🇳', bottom1: 'with', bottom2: 'love' },
              { top: 'free', mid: 'delivery', emoji: '🚚', bottom1: 'above', bottom2: '₹999' },
              { top: 'same', mid: 'day', emoji: '⚡', bottom1: 'indore', bottom2: 'delivery' },
            ];
            const col = colors[idx % colors.length];
            const msg = messages[idx % messages.length];
            return (
              <div
                key={idx}
                className="flex-center footer-sticker-circle"
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  backgroundColor: col.bg,
                  color: col.text,
                  flexDirection: 'column',
                  padding: '0.5rem',
                  fontSize: '0.55rem',
                  fontWeight: 900,
                  textAlign: 'center',
                  lineHeight: '1.2',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.02em',
                  flexShrink: 0,
                  animation: idx % 2 === 0 ? 'spin-clockwise 20s linear infinite' : 'spin-counter-clockwise 20s linear infinite'
                }}
              >
                <span>{msg.top}</span>
                <span>{msg.mid}</span>
                <span style={{ fontSize: '0.75rem', margin: '0.05rem 0' }}>{msg.emoji}</span>
                <span>{msg.bottom1}</span>
                <span>{msg.bottom2}</span>
              </div>
            );
          })}
        </div>
      </div>
    </footer>
  );
};
