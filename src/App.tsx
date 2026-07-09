import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider, useCart } from './context/CartContext';
import { products } from './data/products';
import type { Product } from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { AboutContact } from './pages/AboutContact';
import { Policies } from './pages/Policies';
import { SupportPages } from './pages/SupportPages';
import { Gifting } from './pages/Gifting';
import { Check, ChevronUp } from 'lucide-react';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // Toast Notification State
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: '',
  });

  const { addToCart } = useCart();

  // Back to Top visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter 4 popular products as best sellers for the home page
  const bestSellers = products.filter((p) => p.popular).slice(0, 4);

  const handleAddToCart = (product: Product, quantity = 1) => {
    addToCart(product, quantity);
    
    // Show toast
    setToast({
      show: true,
      message: `Added ${quantity} x ${product.name.split(' — ')[0]} to cart!`,
    });
  };

  // Automatically hide toast
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((t) => ({ ...t, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Dynamic Browser Document Title & Meta Description for SEO
  useEffect(() => {
    let title = 'Ourmaali — 100% Natural Plant Care Solutions | Indore';
    let desc = 'Explore chemical-free, organic nutrition sprays, seaweed GrowTabs, waxy indoor plants, and premium compost mixes at Ourmaali — India\'s premier organic plant store. www.ourmaali.in | +91 97527 19475';
    
    switch (currentPage) {
      case 'home':
        title = 'Ourmaali — India\'s #1 Organic Plant Care Store | www.ourmaali.in';
        desc = 'Shop 100% chemical-free plant sprays, GrowTabs, premium soils, seeds, and indoor plants at Ourmaali. Same-day delivery in Indore. Call +91 97527 19475.';
        break;
      case 'shop':
        title = 'Shop Organic Plant Care, Plants, Seeds & GrowTabs | Ourmaali';
        desc = 'Buy organic nutrition sprays, slow-release GrowTabs, indoor plants, coco peat, seeds, and premium vermicompost at www.ourmaali.in. Same-day Indore delivery.';
        break;
      case 'product-details':
        if (selectedProductId) {
          const prod = products.find(p => p.id === selectedProductId);
          if (prod) {
            title = `${prod.name.split(' — ')[0]} | Organic Plant Care by Ourmaali`;
            desc = `Buy ${prod.name} (${prod.packSize}) at ₹${prod.mrp}. 100% natural formula from Indore's organic potting studio.`;
          }
        }
        break;
      case 'cart':
        title = 'Your Shopping Bag | Ourmaali Plant Care';
        break;
      case 'checkout':
        title = 'Secure Checkout | Ourmaali Earth Science';
        break;
      case 'contact':
        title = 'About Ourmaali & Contact Our Indore Potting Studio | ourmaali.in';
        desc = 'Contact Ourmaali at Banganga Main Road, Indore (M.P). Call +91 9752719475 or +91 9399453286 or email ourmaali.support@gmail.com for expert plant consultations.';
        break;
      case 'policies-privacy':
        title = 'Privacy Policy | Ourmaali Earth Science';
        break;
      case 'policies-terms':
        title = 'Terms & Conditions | Ourmaali';
        break;
      case 'policies-shipping':
        title = 'Shipping, Same-Day Indore Delivery & Returns | Ourmaali';
        break;
      case 'support-faq':
        title = 'Frequently Asked Questions & Support | Ourmaali';
        break;
      case 'support-care':
        title = 'Houseplant Care & Watering Guides | Ourmaali';
        break;
      case 'support-track':
        title = 'Track Your Indore Delivery | Ourmaali';
        break;
      case 'gifting':
        title = 'Green Gifting — Custom Plant Gift Boxes | Ourmaali';
        desc = 'Build a custom plant gift box with live plants, designer planters, and organic care sprays. Perfect for birthdays, housewarmings, and anniversaries.';
        break;
    }
    
    document.title = title;
    
    // Update HTML meta description tag
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', desc);
    }
  }, [currentPage, selectedProductId]);

  // Page switcher rendering
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            setCurrentPage={setCurrentPage}
            setSelectedProductId={setSelectedProductId}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            bestSellers={bestSellers}
          />
        );
      case 'shop':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="all"
          />
        );
      case 'shop-plants':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="plants"
          />
        );
      case 'shop-seeds':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="seeds"
          />
        );
      case 'shop-care':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="sprays"
          />
        );
      case 'shop-media':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="media"
          />
        );
      case 'shop-growtab':
        return (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="growtab"
          />
        );
      case 'product-details':
        return selectedProductId ? (
          <ProductDetails
            productId={selectedProductId}
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <Shop
            setSelectedProductId={setSelectedProductId}
            setCurrentPage={setCurrentPage}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            initialCategory="all"
          />
        );
      case 'cart':
        return <Cart setCurrentPage={setCurrentPage} />;
      case 'checkout':
        return <Checkout setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <AboutContact />;
      case 'gifting':
        return (
          <Gifting
            setCurrentPage={setCurrentPage}
            onAddToCart={handleAddToCart}
          />
        );
      case 'policies-privacy':
        return <Policies initialTab="privacy" />;
      case 'policies-terms':
        return <Policies initialTab="terms" />;
      case 'policies-shipping':
        return <Policies initialTab="shipping" />;
      case 'support-faq':
        return <SupportPages initialTab="faq" />;
      case 'support-care':
        return <SupportPages initialTab="care" />;
      case 'support-track':
        return <SupportPages initialTab="track" />;
      default:
        return (
          <Home
            setCurrentPage={setCurrentPage}
            setSelectedProductId={setSelectedProductId}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            bestSellers={bestSellers}
          />
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />

      {/* Main Content Area with Transitions */}
      <main style={{ flexGrow: 1 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (selectedProductId || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Back to Top Button */}
      <button
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Back to top"
      >
        <ChevronUp size={20} />
      </button>

      {/* Toast Alert */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '30px',
              right: '30px',
              zIndex: 999,
              backgroundColor: 'var(--primary-deep)',
              color: 'var(--bg-soft)',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div
              className="flex-center"
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-accent)',
                color: 'var(--primary-deep)',
              }}
            >
              <Check size={14} strokeWidth={3} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
