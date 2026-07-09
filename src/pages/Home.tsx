import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf,
  ChevronRight,
  ChevronLeft,
  Sprout,
  ShieldCheck,
  Star,
  Play,
  Truck,
  Plus,
  Minus,
  Clock
} from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface HomeProps {
  setCurrentPage: (page: string) => void;
  setSelectedProductId: (id: string | null) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  bestSellers: Product[];
}

export const Home: React.FC<HomeProps> = ({
  setCurrentPage,
  setSelectedProductId,
  onAddToCart,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [spotlightQty, setSpotlightQty] = useState(1);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [activeGrowtabTab, setActiveGrowtabTab] = useState<'description' | 'how-to' | 'benefits'>('description');
  const [hoveredHotspot, setHoveredHotspot] = useState<'leaves' | 'soil' | 'roots' | null>(null);

  // Auto-rotate hero slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Grouped products to populate mockup sections
  const beginnerFriendly = products.filter(p => ['snake-plant', 'jade-plant', 'money-plant', 'zz-plant'].includes(p.id));
  const newInProducts = products.filter(p => ['jasmine-plant', 'hibiscus-plant', 'lucky-bamboo', 'potting-mix'].includes(p.id));
  const sprayProducts = products.filter(p => p.category === 'sprays' || p.category === 'protection');
  const floweringPlants = products.filter(p => ['peace-lily', 'jasmine-plant', 'hibiscus-plant', 'tulsi'].includes(p.id));
  const seedProducts = products.filter(p => p.category === 'seeds').slice(0, 4);

  // Care products for Blueprint
  const bpSprays = products.find(p => p.id === 'hari-pankh') || products[0];
  const bpGrowtab = products.find(p => p.id === 'growtab') || products[0];
  const bpMedia = products.find(p => p.id === 'potting-mix') || products[0];

  // GrowTab spotlight product object
  const growtabProduct = products.find(p => p.id === 'growtab') || products[0];

  // Carousel scroll functions
  const scrollContainer = (id: string, direction: 'left' | 'right') => {
    const el = document.getElementById(id);
    if (el) {
      const scrollAmount = direction === 'left' ? -310 : 310;
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const navigateToCategory = (catId: string) => {
    if (catId === 'plants') setCurrentPage('shop-plants');
    else if (catId === 'seeds') setCurrentPage('shop-seeds');
    else if (catId === 'sprays') setCurrentPage('shop-care');
    else if (catId === 'protection') setCurrentPage('shop-care');
    else if (catId === 'media') setCurrentPage('shop-media');
    else if (catId === 'growtab') setCurrentPage('shop-growtab');
    else setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle FAQ
  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div>
      {/* Top Announcement Bar */}
      <div className="top-announcement">
        🌿 Indore's Own Plant & Gardening Shop — Same Day Delivery Available!
      </div>

      {/* Modern Mockup Hero Section */}
      <section className="hero-section-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {currentHeroSlide === 0 && (
                <div className="hero-layout-grid">
                  {/* Left Card (Forest Green) */}
                  <div className="hero-left-green-card">
                    <div>
                      <h2>
                        Unlock <span>Lush Green</span> Foliage Naturally.
                      </h2>
                      <p>
                        100% natural, scientifically formulated plant nutrition sprays, botanical protectors, and organic soil mixes. Crafted locally in Indore.
                      </p>
                    </div>
                    <button className="btn btn-yellow" onClick={() => setCurrentPage('shop-care')} style={{ alignSelf: 'flex-start' }}>
                      Shop Care Solutions <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Center Card Wrapper (Organic Video/Image) */}
                  <div className="hero-center-wrapper" style={{ position: 'relative' }}>
                    <div className="hero-center-media-card">
                      <img src="/images/hero.png" alt="Gardener caring for houseplants" />
                      <div className="hero-center-overlay flex-center" style={{ gap: '0.4rem', zIndex: 10 }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#89C053', animation: 'pulse 1.5s infinite' }} />
                        <span>Live from Indore Studio</span>
                      </div>
                    </div>

                    {/* Floating Card 1: Product Spotlight */}
                    <div className="hero-floating-card hero-floating-card-1" style={{
                      position: 'absolute',
                      top: '60px',
                      right: '-10px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(8px)',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '8px',
                      boxShadow: '0 8px 20px rgba(11, 76, 54, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      border: '1px solid rgba(255, 255, 255, 0.4)',
                      zIndex: 15
                    }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: 'var(--primary-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                        <Leaf size={14} />
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '0.75rem', color: 'var(--primary-deep)', fontWeight: 800, margin: 0 }}>Hari Pankh</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Star size={9} fill="#FFA800" color="#FFA800" />
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>4.9 (148)</span>
                        </div>
                      </div>
                    </div>

                    {/* Floating Card 2: Quick Delivery Indicator */}
                    <div className="hero-floating-card hero-floating-card-2" style={{
                      position: 'absolute',
                      bottom: '20px',
                      left: '-10px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(8px)',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '8px',
                      boxShadow: '0 8px 20px rgba(11, 76, 54, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      border: '1px solid rgba(255, 255, 255, 0.4)',
                      zIndex: 15
                    }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--highlight-yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-deep)' }}>
                        <Truck size={14} />
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '0.75rem', color: 'var(--primary-deep)', fontWeight: 800, margin: 0 }}>Same-Day Dispatch</h4>
                        <span style={{ fontSize: '0.65rem', color: 'var(--primary-main)', fontWeight: 700 }}>Before 2:00 PM</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Card (Delivery Details) */}
                  <div className="hero-right-delivery-card">
                    <div className="delivery-subcard">
                      <Truck size={32} style={{ color: 'var(--primary-main)', marginBottom: '0.75rem' }} />
                      <h3>Fast Delivery</h3>
                      <p>Same-day delivery across Indore. Standard shipping all over India in 3-5 days.</p>
                    </div>
                    
                    <div className="delivery-subcard rating-badge-card">
                      <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.5rem' }}>
                        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--warm-accent)" color="var(--warm-accent)" />)}
                      </div>
                      <h3>5,000+ Happy Roots</h3>
                      <p>Indore's trusted source for home gardening advice and chemical-free products.</p>
                    </div>
                  </div>
                </div>
              )}

              {currentHeroSlide === 1 && (
                <div className="gifting-banner" style={{ gridTemplateColumns: '1.2fr 1fr', padding: '3.5rem 3rem', background: 'linear-gradient(135deg, #0B4C36 0%, #155E45 100%)', color: '#FFF' }}>
                  <div className="gifting-content">
                    <span className="badge" style={{ backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)' }}>Gift Green Collection</span>
                    <h2 style={{ fontSize: '2.75rem', color: '#FFF', marginTop: '1rem', fontWeight: 800 }}>Gift A Green Companion</h2>
                    <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', margin: '1.25rem 0', lineHeight: 1.6 }}>
                      Double the joy with waxy foliage indoor snake plants, Mogra Jasmine, and peace lilies, paired inside handcrafted ceramic clay pots with organic seaweed food.
                    </p>
                    <button className="btn btn-yellow" onClick={() => setCurrentPage('shop-plants')} style={{ marginTop: '0.5rem' }}>
                      Explore Gifting Boxes <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="gifting-img-wrap" style={{ aspectRatio: '1.5', overflow: 'hidden', borderRadius: '8px' }}>
                    <img src="/images/hero.png" alt="Gifting plants collection" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
              )}

              {currentHeroSlide === 2 && (
                <div className="founder-section-wrapper" style={{ gridTemplateColumns: '1.2fr 1fr', padding: '3.5rem 3rem', backgroundColor: 'var(--highlight-yellow)', color: 'var(--primary-deep)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                  <div className="founder-message" style={{ color: 'var(--primary-deep)' }}>
                    <span className="badge" style={{ backgroundColor: 'var(--primary-deep)', color: 'var(--highlight-yellow)' }}>Potting Studio Services</span>
                    <h2 style={{ fontSize: '2.75rem', color: 'var(--primary-deep)', marginTop: '1rem', fontWeight: 800 }}>Free Soil Consultations</h2>
                    <p style={{ color: 'rgba(11,76,54,0.9)', fontSize: '1rem', margin: '1.25rem 0', lineHeight: 1.6 }}>
                      Bring a scoop of your soil to our Banganga Road Nursery & Potting Studio in Indore. Our soil scientists will test its organic composition and prescribe natural mineral boost templates for free.
                    </p>
                    <button className="btn btn-primary" onClick={() => setCurrentPage('contact')} style={{ marginTop: '0.5rem' }}>
                      Locate Potting Studio <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="founder-img-wrap" style={{ aspectRatio: '1.5', overflow: 'hidden', borderRadius: '12px', border: '1.5px solid rgba(11,76,54,0.1)' }}>
                    <img src="/images/soil.png" alt="Soil composition analysis" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Hero Slider Dots */}
          <div className="hero-slider-dots flex-center" style={{ gap: '0.5rem', marginTop: '1.5rem' }}>
            {[0, 1, 2].map((slideIdx) => (
              <button
                key={slideIdx}
                onClick={() => setCurrentHeroSlide(slideIdx)}
                style={{
                  width: currentHeroSlide === slideIdx ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: currentHeroSlide === slideIdx ? 'var(--primary-deep)' : 'var(--border-color)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: 'none',
                  outline: 'none'
                }}
                title={`Go to slide ${slideIdx + 1}`}
              />
            ))}
          </div>

          {/* Yellow Feature Bar */}
          <div className="hero-features-yellow-bar">
            <div className="feature-bar-item">
              <div className="feature-bar-icon-wrap flex-center"><Leaf size={18} /></div>
              <div>
                <h4>100% Organic</h4>
                <p>No synthetic chemicals</p>
              </div>
            </div>
            <div className="feature-bar-item">
              <div className="feature-bar-icon-wrap flex-center"><Sprout size={18} /></div>
              <div>
                <h4>Microbe Booster</h4>
                <p>Enriches living soil</p>
              </div>
            </div>
            <div className="feature-bar-item">
              <div className="feature-bar-icon-wrap flex-center"><ShieldCheck size={18} /></div>
              <div>
                <h4>Safe for Kids/Pets</h4>
                <p>Non-toxic formulations</p>
              </div>
            </div>
            <div className="feature-bar-item">
              <div className="feature-bar-icon-wrap flex-center"><Clock size={18} /></div>
              <div>
                <h4>Expert Support</h4>
                <p>Garden care tips daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Badges Carousel Row */}
      <section className="category-badges-section">
        <div className="container">
          <div className="categories-carousel-row">
            {[
              { id: 'sprays', label: 'Sprays', img: '/images/sprays.png' },
              { id: 'growtab', label: 'Tablets', img: '/images/growtab.png' },
              { id: 'media', label: 'Soil Mix', img: '/images/soil.png' },
              { id: 'seeds', label: 'Seeds', img: '/images/soil.png' },
              { id: 'plants', label: 'Indoor Plants', img: '/images/hero.png' },
              { id: 'plants', label: 'Flowering', img: '/images/hero.png' }
            ].map((cat, idx) => (
              <div className="category-badge-item" key={idx} onClick={() => navigateToCategory(cat.id)}>
                <div className="category-badge-circle flex-center">
                  <img src={cat.img} alt={cat.label} className="category-badge-img" />
                </div>
                <span className="category-badge-label">{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Friendly Plants Section */}
      <section className="section-padding container">
        <div className="section-header-row">
          <div className="section-header-title">
            <span>Perfect for Starters</span>
            <h2>Beginner Friendly Plants</h2>
          </div>
          <div className="slider-nav-buttons">
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('beginner-carousel', 'left')}>
              <ChevronLeft size={20} />
            </button>
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('beginner-carousel', 'right')}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="horizontal-scroll-container" id="beginner-carousel">
          {beginnerFriendly.map((prod) => (
            <div key={prod.id}>
              <ProductCard
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Plant Care Blueprint */}
      <section className="section-padding blueprint-section" style={{ backgroundColor: '#0B4C36', color: '#FFF', position: 'relative', overflow: 'hidden' }}>
        {/* Background Grid Pattern Overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, backgroundImage: 'radial-gradient(var(--primary-main) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-title-wrap text-center" style={{ marginBottom: '4rem' }}>
            <span className="section-subtitle" style={{ color: 'var(--highlight-yellow)', display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.4rem 1rem', borderRadius: '30px', fontWeight: '800' }}>🔬 Plant Care Science</span>
            <h2 className="section-title" style={{ color: '#FFF', fontSize: '2.8rem', marginTop: '1rem' }}>The Potting Care Blueprint</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
              Every part of your plant requires tailored minerals. Hover over each card to see the bio-network in action.
            </p>
          </div>

          <div className="blueprint-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: '2rem', alignItems: 'center' }}>
            
            {/* Left Column: Leaf & Root Callouts */}
            <div className="blueprint-col-left" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {/* Card 1: Leaves (Hari Pankh) */}
              <div
                className={`blueprint-card ${hoveredHotspot === 'leaves' ? 'active' : ''}`}
                onMouseEnter={() => setHoveredHotspot('leaves')}
                onMouseLeave={() => setHoveredHotspot(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  transition: 'var(--transition-smooth)',
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 3
                }}
              >
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <img src={bpSprays.image} alt={bpSprays.name} style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', padding: '0.25rem' }} />
                  <div>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--primary-main)', fontWeight: 800 }}>Leaf Absorption</span>
                    <h3 style={{ fontSize: '1.15rem', color: '#FFF', fontWeight: 700, margin: '0.1rem 0' }}>{bpSprays.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--highlight-yellow)', fontWeight: 700 }}>₹{bpSprays.mrp}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  Cold-pressed organic liquid spray. Nitrogen-rich particles absorb directly through leaf stomata for instant green gloss.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => onAddToCart(bpSprays, 1)}
                  style={{ width: '100%', padding: '0.6rem', fontSize: '0.75rem', background: hoveredHotspot === 'leaves' ? 'var(--primary-main)' : 'rgba(255,255,255,0.1)', border: 'none', color: '#FFF' }}
                >
                  Quick Add
                </button>
              </div>

              {/* Card 2: Roots/Media (Potting Mix) */}
              <div
                className={`blueprint-card ${hoveredHotspot === 'roots' ? 'active' : ''}`}
                onMouseEnter={() => setHoveredHotspot('roots')}
                onMouseLeave={() => setHoveredHotspot(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  transition: 'var(--transition-smooth)',
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 3
                }}
              >
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <img src={bpMedia.image} alt={bpMedia.name} style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', padding: '0.25rem' }} />
                  <div>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--primary-main)', fontWeight: 800 }}>Root Aeration</span>
                    <h3 style={{ fontSize: '1.15rem', color: '#FFF', fontWeight: 700, margin: '0.1rem 0' }}>{bpMedia.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--highlight-yellow)', fontWeight: 700 }}>₹{bpMedia.mrp}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  Premium organic potting soil mixed with vermicompost & charcoal chips. Creates spongy air pockets for maximum root breathing.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => onAddToCart(bpMedia, 1)}
                  style={{ width: '100%', padding: '0.6rem', fontSize: '0.75rem', background: hoveredHotspot === 'roots' ? 'var(--primary-main)' : 'rgba(255,255,255,0.1)', border: 'none', color: '#FFF' }}
                >
                  Quick Add
                </button>
              </div>
            </div>

            {/* Center Column: Interactive Plant Image with SVG Connectors */}
            <div className="blueprint-col-center" style={{ position: 'relative', display: 'flex', justifyContent: 'center', height: '480px' }}>
              
              {/* Plant Graphic inside Circular Glowing Radar */}
              <div className="blueprint-plant-radar flex-center" style={{
                position: 'relative',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0, 181, 102, 0.08) 0%, transparent 70%)',
                border: '1px dashed rgba(0, 181, 102, 0.2)',
                alignSelf: 'center',
                zIndex: 2
              }}>
                <img
                  src="/images/hero.png"
                  alt="Organic plant model"
                  style={{
                    width: '240px',
                    height: '240px',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))',
                    transform: hoveredHotspot ? 'scale(1.03)' : 'scale(1)',
                    transition: 'var(--transition-smooth)'
                  }}
                />

                {/* Hotspot 1: Leaves (Top Leaf zone) */}
                <div
                  className={`blueprint-hotspot-pin ${hoveredHotspot === 'leaves' ? 'hovered' : ''}`}
                  onMouseEnter={() => setHoveredHotspot('leaves')}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  style={{
                    position: 'absolute',
                    top: '60px',
                    left: '120px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: 'var(--primary-main)',
                    border: '3px solid #FFF',
                    cursor: 'pointer',
                    boxShadow: '0 0 10px rgba(0,181,102,0.8)',
                    zIndex: 10
                  }}
                >
                  <span className="hotspot-pulse" style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '-6px',
                    right: '-6px',
                    bottom: '-6px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary-main)',
                    animation: 'pulse 1.5s infinite',
                    opacity: hoveredHotspot === 'leaves' ? 1 : 0.6
                  }} />
                </div>

                {/* Hotspot 2: Soil (Middle Pot rim zone) */}
                <div
                  className={`blueprint-hotspot-pin ${hoveredHotspot === 'soil' ? 'hovered' : ''}`}
                  onMouseEnter={() => setHoveredHotspot('soil')}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  style={{
                    position: 'absolute',
                    bottom: '95px',
                    right: '80px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: 'var(--highlight-yellow)',
                    border: '3px solid #FFF',
                    cursor: 'pointer',
                    boxShadow: '0 0 10px rgba(254,208,47,0.8)',
                    zIndex: 10
                  }}
                >
                  <span className="hotspot-pulse" style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '-6px',
                    right: '-6px',
                    bottom: '-6px',
                    borderRadius: '50%',
                    border: '2px solid var(--highlight-yellow)',
                    animation: 'pulse 1.5s infinite',
                    opacity: hoveredHotspot === 'soil' ? 1 : 0.6
                  }} />
                </div>

                {/* Hotspot 3: Roots (Bottom Pot base zone) */}
                <div
                  className={`blueprint-hotspot-pin ${hoveredHotspot === 'roots' ? 'hovered' : ''}`}
                  onMouseEnter={() => setHoveredHotspot('roots')}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '110px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: 'var(--primary-main)',
                    border: '3px solid #FFF',
                    cursor: 'pointer',
                    boxShadow: '0 0 10px rgba(0,181,102,0.8)',
                    zIndex: 10
                  }}
                >
                  <span className="hotspot-pulse" style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '-6px',
                    right: '-6px',
                    bottom: '-6px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary-main)',
                    animation: 'pulse 1.5s infinite',
                    opacity: hoveredHotspot === 'roots' ? 1 : 0.6
                  }} />
                </div>
              </div>

              {/* Animated SVG Connections Overlay */}
              <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                <defs>
                  <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary-main)" />
                  </marker>
                  <marker id="arrow-yellow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--highlight-yellow)" />
                  </marker>
                </defs>

                {/* Path 1: Leaves Card (Left-Top) -> Leaf Hotspot (120px x 215px approx in SVG space) */}
                <path
                  d="M 80,140 Q 110,80 128,140"
                  fill="none"
                  stroke={hoveredHotspot === 'leaves' ? 'var(--primary-main)' : 'rgba(255,255,255,0.15)'}
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                  className={hoveredHotspot === 'leaves' ? 'svg-flow-active' : ''}
                  style={{ transition: 'stroke 0.3s ease' }}
                  markerEnd="url(#arrow-green)"
                />

                {/* Path 2: Soil Card (Right-Middle) -> Soil Hotspot (240px x 290px approx in SVG space) */}
                <path
                  d="M 330,240 Q 280,240 240,280"
                  fill="none"
                  stroke={hoveredHotspot === 'soil' ? 'var(--highlight-yellow)' : 'rgba(255,255,255,0.15)'}
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                  className={hoveredHotspot === 'soil' ? 'svg-flow-active' : ''}
                  style={{ transition: 'stroke 0.3s ease' }}
                  markerEnd="url(#arrow-yellow)"
                />

                {/* Path 3: Roots Card (Left-Bottom) -> Root Hotspot (120px x 340px approx in SVG space) */}
                <path
                  d="M 80,340 Q 110,400 120,380"
                  fill="none"
                  stroke={hoveredHotspot === 'roots' ? 'var(--primary-main)' : 'rgba(255,255,255,0.15)'}
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                  className={hoveredHotspot === 'roots' ? 'svg-flow-active' : ''}
                  style={{ transition: 'stroke 0.3s ease' }}
                  markerEnd="url(#arrow-green)"
                />
              </svg>
            </div>

            {/* Right Column: Soil Nutrition (GrowTabs) & Indore Studio Stats */}
            <div className="blueprint-col-right" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {/* Card 3: Soil Nutrition (GrowTabs) */}
              <div
                className={`blueprint-card ${hoveredHotspot === 'soil' ? 'active' : ''}`}
                onMouseEnter={() => setHoveredHotspot('soil')}
                onMouseLeave={() => setHoveredHotspot(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  transition: 'var(--transition-smooth)',
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 3
                }}
              >
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <img src={bpGrowtab.image} alt={bpGrowtab.name} style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', padding: '0.25rem' }} />
                  <div>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--highlight-yellow)', fontWeight: 800 }}>Slow-Release Soil</span>
                    <h3 style={{ fontSize: '1.15rem', color: '#FFF', fontWeight: 700, margin: '0.1rem 0' }}>{bpGrowtab.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--highlight-yellow)', fontWeight: 700 }}>₹{bpGrowtab.mrp}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  Tablet form factor inserts into soil. Dissolves slowly over 15 days to continuously release seaweed nutrients directly to root fibers.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => onAddToCart(bpGrowtab, 1)}
                  style={{ width: '100%', padding: '0.6rem', fontSize: '0.75rem', background: hoveredHotspot === 'soil' ? 'var(--highlight-yellow)' : 'rgba(255,255,255,0.1)', border: 'none', color: hoveredHotspot === 'soil' ? 'var(--primary-deep)' : '#FFF', fontWeight: 700 }}
                >
                  Quick Add
                </button>
              </div>

              {/* Stats Card: Indore Quality Check */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(0, 181, 102, 0.15) 0%, rgba(11, 76, 54, 0.4) 100%)',
                border: '1px solid rgba(0, 181, 102, 0.3)',
                borderRadius: '16px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                textAlign: 'center'
              }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--primary-main)', fontWeight: 800, marginBottom: '0.5rem' }}>Ourmaali Quality Guard</h4>
                <h3 style={{ fontSize: '1.8rem', color: '#FFF', fontWeight: 800, marginBottom: '0.25rem' }}>100% Organic</h3>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.4' }}>
                  Tested and packed at Banganga Road Potting Studio in Indore. Fully certified chemical-free, toxic-free and pet-safe.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stories of Our Maali (Reels section) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header-row">
            <div className="section-header-title">
              <span>Gardens of Indore</span>
              <h2>Stories of Our Maali</h2>
            </div>
            <div className="slider-nav-buttons">
              <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('reels-carousel', 'left')}>
                <ChevronLeft size={20} />
              </button>
              <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('reels-carousel', 'right')}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="reels-scroll-row" id="reels-carousel">
            {[
              { title: 'Lush Snake Plant setup', label: 'Indore balcony garden', img: '/images/hero.png' },
              { title: 'GrowTab tablet application', label: 'Root zone placement', img: '/images/growtab.png' },
              { title: 'Misting Mogra Jasmine', label: 'Summer bloom results', img: '/images/sprays.png' },
              { title: 'Mixing Vermicompost media', label: 'Potting mix preparation', img: '/images/soil.png' },
              { title: 'Happy Monstera Unboxing', label: 'Living room transformation', img: '/images/happy_farmer_1.png' },
              { title: 'Organic Kitchen Garden', label: 'Fresh rooftop veggies', img: '/images/happy_farmer_3.png' }
            ].map((reel, idx) => (
              <div className="reel-card" key={idx}>
                <img src={reel.img} alt={reel.title} />
                <button className="reel-play-btn flex-center">
                  <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />
                </button>
                <div className="reel-footer">
                  <h4>{reel.title}</h4>
                  <p>{reel.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New In Section */}
      <section className="section-padding container">
        <div className="section-header-row">
          <div className="section-header-title">
            <span>Fresh Arrivals</span>
            <h2>New In Store</h2>
          </div>
          <div className="slider-nav-buttons">
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('newin-carousel', 'left')}>
              <ChevronLeft size={20} />
            </button>
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('newin-carousel', 'right')}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="horizontal-scroll-container" id="newin-carousel">
          {newInProducts.map((prod) => (
            <div key={prod.id}>
              <ProductCard
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Protect & Grow Section (Sprays Focus Grid) */}
      <section className="section-padding protect-grow-section">
        <div className="container">
          <div className="section-title-wrap text-center" style={{ marginBottom: '4.5rem' }}>
            <span className="section-subtitle">Plant Protection & Nutrition</span>
            <h2 className="section-title" style={{ fontSize: '3rem' }}>Protect & Grow Your Plants</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '600px', margin: '0 auto' }}>
              Organic liquid formulations packed with humic extracts and botanical oils to defend and feed leaves.
            </p>
          </div>

          <div className="protect-grow-grid">
            {sprayProducts.slice(0, 4).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flowering Plants Section */}
      <section className="section-padding container">
        <div className="section-header-row">
          <div className="section-header-title">
            <span>Seasonal Blooms</span>
            <h2>Flowering Collections</h2>
          </div>
          <div className="slider-nav-buttons">
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('flowering-carousel', 'left')}>
              <ChevronLeft size={20} />
            </button>
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('flowering-carousel', 'right')}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="horizontal-scroll-container" id="flowering-carousel">
          {floweringPlants.map((prod) => (
            <div key={prod.id}>
              <ProductCard
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table: Organic vs Chemical */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-title-wrap text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-subtitle">The Truth of Plant Care</span>
            <h2 className="section-title">Why Choose Organic Care?</h2>
          </div>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature Details</th>
                  <th className="highlight-col">Ourmaali Plant Care</th>
                  <th>Chemical Fertilizers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Toxicity Profile</strong></td>
                  <td className="highlight-col">🌱 100% Non-Toxic (Safe for Kids &amp; Pets)</td>
                  <td style={{ color: 'var(--text-muted)' }}>❌ Toxic compounds (requires gloves/masks)</td>
                </tr>
                <tr>
                  <td><strong>Soil Health Impact</strong></td>
                  <td className="highlight-col">🌱 Stimulates microbial activity &amp; aeration</td>
                  <td style={{ color: 'var(--text-muted)' }}>❌ Depletes soil minerals &amp; kills good bacteria</td>
                </tr>
                <tr>
                  <td><strong>Root Burn Risk</strong></td>
                  <td className="highlight-col">🌱 Zero risk (slow, balanced release)</td>
                  <td style={{ color: 'var(--text-muted)' }}>❌ High risk of acid salt accumulation &amp; leaf burn</td>
                </tr>
                <tr>
                  <td><strong>Mineral Diversity</strong></td>
                  <td className="highlight-col">🌱 8+ micronutrients &amp; amino humates</td>
                  <td style={{ color: 'var(--text-muted)' }}>❌ High NPK content only (no trace minerals)</td>
                </tr>
                <tr>
                  <td><strong>Residual Coating</strong></td>
                  <td className="highlight-col">🌱 Leaves digest formula clean</td>
                  <td style={{ color: 'var(--text-muted)' }}>❌ White salt streaks block stomata pores</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Grow From Your Home Seeds Section */}
      <section className="section-padding container">
        <div className="section-header-row">
          <div className="section-header-title">
            <span>Kitchen Gardening</span>
            <h2>Grow From Your Home Seeds</h2>
          </div>
          <div className="slider-nav-buttons">
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('seeds-carousel', 'left')}>
              <ChevronLeft size={20} />
            </button>
            <button className="slider-nav-btn flex-center" onClick={() => scrollContainer('seeds-carousel', 'right')}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="horizontal-scroll-container" id="seeds-carousel">
          {seedProducts.map((prod) => (
            <div key={prod.id}>
              <ProductCard
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Pink Gifting Banner */}
      <section className="container" style={{ marginBottom: '5rem' }}>
        <div className="gifting-banner">
          <div className="gifting-content">
            <span style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: '700', color: '#8C4D79', letterSpacing: '0.1em' }}>
              Special Celebrations
            </span>
            <h2>Gift Green & Grow Love</h2>
            <p>
              Premium terracotta pots paired with elegant, air-purifying indoor house plants. Curated with organic fertilizer tabs and a hand-written garden card.
            </p>
            <button className="btn btn-primary" onClick={() => setCurrentPage('shop')} style={{ backgroundColor: '#582C4D', color: '#FFF' }}>
              Explore Gifting Boxes
            </button>
          </div>
          <div className="gifting-img-wrap">
            <img src="/images/hero.png" alt="Plant gifting box mockup" className="gifting-img" />
          </div>
        </div>
      </section>

      {/* Storefront Warehouse Gallery */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-title-wrap text-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-subtitle">Indore Storefront</span>
            <h2 className="section-title">Visit Our Nursery & Studio</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Located at Banganga Main Road, Indore. Come check out our potting stations and grab custom garden mixes.
            </p>
          </div>

          <div className="storefront-grid">
            <div className="storefront-photo"><img src="/images/hero.png" alt="Plant display shelves" /></div>
            <div className="storefront-photo"><img src="/images/soil.png" alt="Potting soil mixing area" /></div>
            <div className="storefront-photo"><img src="/images/sprays.png" alt="Nutrition sprays display shelf" /></div>
            <div className="storefront-photo"><img src="/images/growtab.png" alt="GrowTab packaging container setup" /></div>
          </div>
        </div>
      </section>

      {/* GrowTab Spotlight Showcase */}
      <section className="section-padding container" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div className="section-title-wrap text-center" style={{ marginBottom: '3.5rem' }}>
          <span className="section-subtitle">Plant Care Spotlight</span>
          <h2 className="section-title">Efforless Slow-Release Feeding</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Learn how GrowTabs nourish your indoor and container plants for 15+ days.
          </p>
        </div>

        <div className="growtab-spotlight-wrapper" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'center' }}>
          {/* Left Column: Visual Container */}
          <div className="growtab-visual-column" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="details-img-wrap" style={{ width: '100%', maxWidth: '400px', padding: '1.5rem', background: '#FFF', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)', transition: 'var(--transition-smooth)' }}>
              <img src={growtabProduct.image} alt={growtabProduct.name} className="details-img" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
            </div>
            
            {/* Action Card below image */}
            <div className="growtab-price-box" style={{ marginTop: '1.5rem', display: 'flex', width: '100%', maxWidth: '400px', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary-deep)', color: '#FFF', padding: '1rem 1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
              <div>
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', opacity: 0.8, display: 'block' }}>Package Size</span>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{growtabProduct.packSize}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', opacity: 0.8, display: 'block' }}>Spotlight Price</span>
                <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--highlight-yellow)' }}>₹{growtabProduct.mrp}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Tab Info */}
          <div className="growtab-info-column">
            {/* Custom Tab Selectors */}
            <div className="growtab-tabs" style={{ display: 'flex', borderBottom: '2px solid var(--border-color)', marginBottom: '2rem', gap: '2rem' }}>
              <button
                className={`growtab-tab-btn ${activeGrowtabTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveGrowtabTab('description')}
                style={{
                  paddingBottom: '0.75rem',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: activeGrowtabTab === 'description' ? 'var(--primary-deep)' : 'var(--text-muted)',
                  borderBottom: activeGrowtabTab === 'description' ? '3px solid var(--primary-main)' : '3px solid transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                Overview
              </button>
              <button
                className={`growtab-tab-btn ${activeGrowtabTab === 'how-to' ? 'active' : ''}`}
                onClick={() => setActiveGrowtabTab('how-to')}
                style={{
                  paddingBottom: '0.75rem',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: activeGrowtabTab === 'how-to' ? 'var(--primary-deep)' : 'var(--text-muted)',
                  borderBottom: activeGrowtabTab === 'how-to' ? '3px solid var(--primary-main)' : '3px solid transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                3-Step Care
              </button>
              <button
                className={`growtab-tab-btn ${activeGrowtabTab === 'benefits' ? 'active' : ''}`}
                onClick={() => setActiveGrowtabTab('benefits')}
                style={{
                  paddingBottom: '0.75rem',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: activeGrowtabTab === 'benefits' ? 'var(--primary-deep)' : 'var(--text-muted)',
                  borderBottom: activeGrowtabTab === 'benefits' ? '3px solid var(--primary-main)' : '3px solid transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                Microbe Benefits
              </button>
            </div>

            {/* Tab Contents */}
            <div className="growtab-tab-content-panel" style={{ minHeight: '220px' }}>
              <AnimatePresence mode="wait">
                {activeGrowtabTab === 'description' && (
                  <motion.div
                    key="desc"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="badge" style={{ marginBottom: '0.75rem' }}>{growtabProduct.categoryLabel}</span>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 800 }}>{growtabProduct.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                      {growtabProduct.description} Ourmaali GrowTabs are slow-release organic seaweed feeding pills that disintegrate gently over 15 to 20 days inside the potting soil. They require no measuring, no mixing, and release no offensive odour.
                    </p>
                  </motion.div>
                )}

                {activeGrowtabTab === 'how-to' && (
                  <motion.div
                    key="howto"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', fontWeight: 800 }}>How to Feed in 3 Easy Steps</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                      <div style={{ padding: '1rem', background: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                        <span style={{ display: 'inline-flex', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-deep)', color: '#FFF', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>01</span>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.25rem' }}>Push Tablet</h4>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Insert 1 GrowTab 2-inches deep into moist soil near root zone.</p>
                      </div>
                      <div style={{ padding: '1rem', background: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                        <span style={{ display: 'inline-flex', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-deep)', color: '#FFF', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>02</span>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.25rem' }}>Water Normally</h4>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Water the potting soil thoroughly. The tablet begins releasing nutrition.</p>
                      </div>
                      <div style={{ padding: '1rem', background: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                        <span style={{ display: 'inline-flex', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-deep)', color: '#FFF', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>03</span>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.25rem' }}>Repeat 15 Days</h4>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Continuous supply of trace minerals for bright leaves and thick blooms.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeGrowtabTab === 'benefits' && (
                  <motion.div
                    key="benefits"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 800 }}>Benefits of Cold-Pressed Seaweed</h3>
                    <ul className="tab-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                      {growtabProduct.benefits.map((benefit, idx) => (
                        <li className="tab-list-item" key={idx} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-main)', alignItems: 'center' }}>
                          <div className="flex-center" style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)', flexShrink: 0 }}>
                            <Plus size={10} />
                          </div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quantity Stepper & Buy Box */}
            <div className="details-action-row" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div className="qty-counter">
                <button className="qty-btn" onClick={() => setSpotlightQty(q => q > 1 ? q - 1 : 1)}><Minus size={14} /></button>
                <span className="qty-val">{spotlightQty}</span>
                <button className="qty-btn" onClick={() => setSpotlightQty(q => q + 1)}><Plus size={14} /></button>
              </div>
              <button className="btn btn-primary" style={{ flexGrow: 1, padding: '1rem', fontSize: '0.9rem', borderRadius: '6px' }} onClick={() => onAddToCart(growtabProduct, spotlightQty)}>
                Add to Cart (₹{growtabProduct.mrp * spotlightQty})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Testimonials Section */}
      <section className="section-padding" style={{ backgroundColor: '#F4F8F5', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-title-wrap text-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-subtitle">Real Stories</span>
            <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: '800' }}>1,00,000+ plant parents and counting.</h2>
          </div>

          <div className="reviews-marquee-container">
            <div className="reviews-marquee-track">
            {[
              {
                text: "My Monstera came bigger, bushier than expected - and alive after 3 days in transit to Jaipur.",
                name: "Nandini Shah",
                location: "Jaipur",
                bg: "#F3E6EE",
                color: "#4A1E3E"
              },
              {
                text: "The WhatsApp support saved my Fiddle-leaf when the leaves yellowed. Felt like calling a friend.",
                name: "Aditya Menon",
                location: "Bengaluru",
                bg: "#E6E8E3",
                color: "#1F2925"
              },
              {
                text: "Finally a plant company that actually cares after the sale. Replaced my wilted Peace Lily in 3 days.",
                name: "Priya Ramanathan",
                location: "Chennai",
                bg: "#F3E6EE",
                color: "#4A1E3E"
              },
              {
                text: "Best purchase in months. Soils are healthier, smells like forest rain, and sprays keep bugs away.",
                name: "Saurabh Joshi",
                location: "Delhi",
                bg: "#E6E8E3",
                color: "#1F2925"
              },
              {
                text: "The nutrition spray works like magic! My orchids bloomed within two weeks of first application.",
                name: "Kavita Reddy",
                location: "Hyderabad",
                bg: "#F3E6EE",
                color: "#4A1E3E"
              },
              {
                text: "GrowTabs are a lifesaver. I travel often, and this slow-release food keeps my plants lush for weeks.",
                name: "Vikram Sethi",
                location: "Mumbai",
                bg: "#E6E8E3",
                color: "#1F2925"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  flexShrink: 0,
                  width: '320px',
                  backgroundColor: item.bg,
                  borderRadius: '16px',
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow-sm)',
                  minHeight: '285px',
                  whiteSpace: 'normal'
                }}
              >
                <div>
                  {/* Rating stars */}
                  <div style={{ display: 'flex', gap: '0.2rem', color: '#00B566', marginBottom: '1.25rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p
                    style={{
                      fontStyle: 'italic',
                      fontSize: '1rem',
                      lineHeight: '1.6',
                      color: item.color,
                      fontWeight: '500',
                      marginBottom: '1.5rem'
                    }}
                  >
                    "{item.text}"
                  </p>
                </div>

                {/* User Info Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    className="flex-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(11,76,54,0.1)',
                      color: 'var(--primary-deep)',
                      fontSize: '0.85rem',
                      fontWeight: 800
                    }}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.25rem', margin: 0, color: 'var(--primary-deep)' }}>
                      {item.name}
                      <span
                        className="flex-center"
                        style={{
                          width: '13px',
                          height: '13px',
                          borderRadius: '50%',
                          backgroundColor: '#00B566',
                          color: '#FFF',
                          fontSize: '0.45rem',
                          display: 'inline-flex'
                        }}
                        title="Verified Plant Parent"
                      >
                        ✓
                      </span>
                    </h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message Section */}
      <section className="section-padding container">
        <div className="founder-section-wrapper">
          <div className="founder-img-wrap">
            <img src="/images/hero.png" alt="Ourmaali Founder" className="founder-img" />
          </div>
          <div className="founder-message">
            <span className="founder-title-label">Founder's Vision</span>
            <h3>Feed Your Soil, Grow Your Roots</h3>
            <p>
              "We started Ourmaali with a simple belief: chemical fertilizers are like credit cards for your soil — they give you short-term green gains but deplete your soil's organic capital over time. By feeding plants with active humic acids and seaweed minerals, we restore natural biological life and give plants true resilience."
            </p>
            <span className="founder-signature">R. Chhabra</span>
            <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.25rem' }}>Founder, Ourmaali Earth Science</p>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-title-wrap text-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-subtitle">Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-accordion">
            {[
              {
                q: 'How often should I apply the Hari Pankh spray?',
                a: 'Hari Pankh is a highly concentrated formula. You only need to mix 10ml in 2 litres of water and spray it on the leaves once every 15 days. It is suitable for both indoor houseplants and outdoor seasonal flowers.'
              },
              {
                q: 'Are the GrowTab tablets safe for indoor potted plants?',
                a: 'Yes, GrowTabs are 100% organic, odourless, and extremely safe. You simply insert 1 tablet into the soil near the roots of your medium-sized pot once every 15 days, and then water normally. They release nutrients slowly as you water.'
              },
              {
                q: 'How long does same-day delivery in Indore take?',
                a: 'For orders placed before 2:00 PM, we deliver on the same day across Indore via our local logistics team. Orders placed after 2:00 PM are delivered the next morning.'
              },
              {
                q: 'Can I visit your warehouse on Banganga Road?',
                a: 'Yes, you are welcome to visit our Nursery & Potting Studio at Banganga Main Road, Indore. You can purchase products directly, consult our garden experts, and check out our organic soil formulations.'
              }
            ].map((faq, idx) => (
              <div className={`faq-item ${openFaq === idx ? 'active' : ''}`} key={idx}>
                <div className="faq-trigger" onClick={() => toggleFaq(idx)}>
                  <span className="faq-question">{faq.q}</span>
                  <div style={{ transform: openFaq === idx ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}>
                    <Plus size={18} style={{ color: 'var(--primary-main)' }} />
                  </div>
                </div>
                {openFaq === idx && (
                  <div className="faq-content">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Grid */}
      <section className="section-padding container">
        <div className="section-title-wrap text-center" style={{ marginBottom: '3rem' }}>
          <span className="section-subtitle">Gardening Tips Daily</span>
          <h2 className="section-title">Follow @ourmaali on Instagram</h2>
        </div>

        <div className="instagram-grid">
          {[
            { img: '/images/hero.png', tip: 'How to clean houseplant leaves' },
            { img: '/images/sprays.png', tip: 'Signs of root rot and how to cure' },
            { img: '/images/growtab.png', tip: 'Using seaweed tablets for Adeniums' },
            { img: '/images/soil.png', tip: 'Potting mix ratio for succulents' }
          ].map((item, idx) => (
            <div className="instagram-feed-card" key={idx}>
              <img src={item.img} alt={item.tip} />
              <div className="instagram-hover-overlay flex-center" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span style={{ fontSize: '0.8rem', textAlign: 'center', padding: '0 1rem' }}>{item.tip}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
