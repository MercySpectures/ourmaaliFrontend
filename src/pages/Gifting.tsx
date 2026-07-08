import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Check, ArrowRight, Info, AlertCircle } from 'lucide-react';
import type { Product } from '../data/products';

interface GiftingProps {
  setCurrentPage: (page: string) => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const Gifting: React.FC<GiftingProps> = ({ setCurrentPage, onAddToCart }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedPlant, setSelectedPlant] = useState({ id: 'snake', name: 'Waxy Snake Plant', price: 299, img: '/images/hero.png' });
  const [selectedPot, setSelectedPot] = useState({ id: 'terracotta', name: 'Indore Terracotta Clay Pot', price: 99, color: '#CD5C5C' });
  const [selectedSpray, setSelectedSpray] = useState<{ id: string; name: string; price: number } | null>(null);
  const [giftNote, setGiftNote] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const plants = [
    { id: 'snake', name: 'Waxy Snake Plant', desc: 'Air purifying, low maintenance', price: 299, img: '/images/hero.png' },
    { id: 'jade', name: 'Good Luck Jade Plant', desc: 'Vibrant succulent, thrives in sun', price: 199, img: '/images/hero.png' },
    { id: 'peace-lily', name: 'Elegant Peace Lily', desc: 'Beautiful white blooms, air purifier', price: 349, img: '/images/hero.png' },
    { id: 'jasmine', name: 'Mogra Jasmine (Fragrant)', desc: 'Rich Indian seasonal bloomer', price: 249, img: '/images/hero.png' }
  ];

  const pots = [
    { id: 'terracotta', name: 'Traditional Indore Clay Pot', desc: 'Breathable organic clay, natural look', price: 99, color: '#B35C38' },
    { id: 'pink-ceramic', name: 'Pastel Pink Ceramic Pot', desc: 'Smooth glazed clay with matching tray', price: 199, color: '#ECCBE0' },
    { id: 'green-ceramic', name: 'Forest Green Glazed Pot', desc: 'Luxury deep glaze, looks premium', price: 199, color: '#0B4C36' },
    { id: 'white-ceramic', name: 'Minimalist Alabaster White Pot', desc: 'Matte elegant stone finish', price: 149, color: '#F4F8F5' }
  ];

  const sprays = [
    { id: 'none', name: 'No Care Spray Add-on', price: 0 },
    { id: 'hari-pankh', name: 'Hari Pankh All-in-One Nutrition (100ml)', price: 599 },
    { id: 'phool-shakti', name: 'Phool Shakti Flower Booster (100ml)', price: 599 },
    { id: 'rakshak', name: 'Rakshak Natural Botanical Protector (100ml)', price: 799 }
  ];

  const totalCalculatedPrice = selectedPlant.price + selectedPot.price + (selectedSpray ? selectedSpray.price : 0);

  const selectOccasionPreset = (occasion: string) => {
    if (occasion === 'birthday') {
      setSelectedPlant(plants[2]); // Peace Lily
      setSelectedPot(pots[1]);    // Pink Ceramic
      setSelectedSpray(sprays[2]);  // Flower booster
    } else if (occasion === 'housewarming') {
      setSelectedPlant(plants[0]); // Snake Plant
      setSelectedPot(pots[3]);    // White Ceramic
      setSelectedSpray(sprays[1]);  // Hari Pankh
    } else if (occasion === 'anniversary') {
      setSelectedPlant(plants[3]); // Jasmine
      setSelectedPot(pots[2]);    // Green Ceramic
      setSelectedSpray(sprays[2]);  // Phool Shakti
    }
  };

  const handleAddGiftBoxToCart = () => {
    // Generate a valid Product schema representation
    const bundleName = `Gifting Box: ${selectedPlant.name} in ${selectedPot.name}`;
    const bundleId = `gift-box-${Date.now()}`;
    const descInfo = `${selectedPlant.name} paired with ${selectedPot.name} ${selectedSpray ? 'and ' + selectedSpray.name : ''}. Personal Note: "${giftNote || 'No message'}" from ${senderName || 'Anonymous'} to ${recipientName || 'Someone Special'}.`;

    const dynamicGiftProduct: Product = {
      id: bundleId,
      name: bundleName,
      category: 'plants',
      categoryLabel: 'Custom Gifting Bundle',
      mrp: totalCalculatedPrice,
      packSize: `1 Custom Bundle (Gift Wrapped)`,
      description: descInfo,
      benefits: [
        'Beautiful living houseplant potted in organic soil',
        'Handcrafted premium clay or ceramic planter',
        'Includes custom handwriting message gift card'
      ],
      howToUse: 'Remove wrap, place in bright indirect light. Water only when top soil feels dry.',
      image: '/images/hero.png',
      popular: true
    };

    onAddToCart(dynamicGiftProduct, 1);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      setCurrentPage('cart');
    }, 2000);
  };

  return (
    <div className="section-padding container" style={{ minHeight: '80vh' }}>
      
      {/* Toast Notification */}
      {showSuccessToast && (
        <div style={{
          position: 'fixed',
          top: '90px',
          right: '20px',
          background: 'var(--primary-deep)',
          color: '#FFF',
          padding: '1rem 1.5rem',
          borderRadius: '8px',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          border: '1px solid var(--primary-main)'
        }}>
          <Check size={18} style={{ color: 'var(--primary-main)' }} />
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFF' }}>Gift Box Added!</h4>
            <p style={{ fontSize: '0.75rem', color: '#BCCFC4' }}>Opening your shopping cart now...</p>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="section-title-wrap text-center" style={{ marginBottom: '3rem' }}>
        <span className="badge" style={{ backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)' }}>
          <Gift size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
          Indore Green Gifting
        </span>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary-deep)', marginTop: '0.5rem' }}>
          Build A Custom Gift Box
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
          Deliver lush green joy across Indore on the same day. Choose a plant, pick a hand-finished pot, add organic nutrition, and write a card.
        </p>

        {/* Occasion Quick Presets */}
        <div className="flex-center" style={{ gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Quick Preset:</span>
          <button className="slider-nav-btn" onClick={() => selectOccasionPreset('birthday')} style={{ borderRadius: '20px', padding: '0.35rem 1rem', width: 'auto', height: 'auto', fontSize: '0.75rem', fontWeight: 700 }}>
            🎉 Birthday Cheer
          </button>
          <button className="slider-nav-btn" onClick={() => selectOccasionPreset('anniversary')} style={{ borderRadius: '20px', padding: '0.35rem 1rem', width: 'auto', height: 'auto', fontSize: '0.75rem', fontWeight: 700 }}>
            ❤️ Anniversary Couple
          </button>
          <button className="slider-nav-btn" onClick={() => selectOccasionPreset('housewarming')} style={{ borderRadius: '20px', padding: '0.35rem 1rem', width: 'auto', height: 'auto', fontSize: '0.75rem', fontWeight: 700 }}>
            🏡 New Housewarming
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.7fr 1fr',
        gap: '2.5rem',
        alignItems: 'start'
      }} className="gifting-layout-grid">
        
        {/* Left Column: Selector Form Steps */}
        <div style={{ background: '#FFF', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          
          {/* Step indicators */}
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
            {[
              { num: 1, label: '1. Choose Plant' },
              { num: 2, label: '2. Pick Planter' },
              { num: 3, label: '3. Add Protection' },
              { num: 4, label: '4. Write Message' }
            ].map((step) => (
              <button
                key={step.num}
                onClick={() => setActiveStep(step.num)}
                style={{
                  color: activeStep === step.num ? 'var(--primary-main)' : 'var(--text-muted)',
                  fontWeight: activeStep === step.num ? 800 : 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  borderBottom: activeStep === step.num ? '2.5px solid var(--primary-main)' : 'none',
                  paddingBottom: '0.5rem',
                  marginBottom: '-1.65rem'
                }}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Step 1 Content: Choose Plant */}
          {activeStep === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-deep)' }}>Select A Potted Companion</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="flowering-grid">
                {plants.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPlant(p)}
                    style={{
                      border: selectedPlant.id === p.id ? '2px solid var(--primary-main)' : '1px solid var(--border-color)',
                      backgroundColor: selectedPlant.id === p.id ? '#00b56605' : 'transparent',
                      padding: '1.25rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                  >
                    {selectedPlant.id === p.id && (
                      <span style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'var(--primary-main)', color: '#FFF', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Check size={10} />
                      </span>
                    )}
                    <h4 style={{ color: 'var(--primary-deep)', fontSize: '0.95rem', fontWeight: 700 }}>{p.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.25rem 0 0.75rem 0' }}>{p.desc}</p>
                    <span style={{ fontWeight: 800, color: 'var(--primary-main)', fontSize: '1rem' }}>₹{p.price}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setActiveStep(2)}>
                Next Step: Pick Planter <ArrowRight size={16} />
              </button>
            </motion.div>
          )}

          {/* Step 2 Content: Pick Planter */}
          {activeStep === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-deep)' }}>Pick a Handcrafted Pot</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="flowering-grid">
                {pots.map((pt) => (
                  <div
                    key={pt.id}
                    onClick={() => setSelectedPot(pt)}
                    style={{
                      border: selectedPot.id === pt.id ? '2px solid var(--primary-main)' : '1px solid var(--border-color)',
                      backgroundColor: selectedPot.id === pt.id ? '#00b56605' : 'transparent',
                      padding: '1.25rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative',
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'start'
                    }}
                  >
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: pt.color, border: '1px solid var(--border-color)', marginTop: '2px', flexShrink: 0 }} />
                    <div style={{ flexGrow: 1, textAlign: 'left' }}>
                      <h4 style={{ color: 'var(--primary-deep)', fontSize: '0.95rem', fontWeight: 700 }}>{pt.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.25rem 0 0.5rem 0' }}>{pt.desc}</p>
                      <span style={{ fontWeight: 800, color: 'var(--primary-main)', fontSize: '1rem' }}>₹{pt.price}</span>
                    </div>
                    {selectedPot.id === pt.id && (
                      <span style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'var(--primary-main)', color: '#FFF', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Check size={10} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button className="btn btn-secondary" onClick={() => setActiveStep(1)}>Back</button>
                <button className="btn btn-primary" onClick={() => setActiveStep(3)}>Next Step: Add Care Spray <ArrowRight size={16} /></button>
              </div>
            </motion.div>
          )}

          {/* Step 3 Content: Add Care Spray */}
          {activeStep === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-deep)' }}>Enhance with Botanical Nutrition Spray</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {sprays.map((sp) => (
                  <div
                    key={sp.id}
                    onClick={() => setSelectedSpray(sp.id === 'none' ? null : sp)}
                    style={{
                      border: (sp.id === 'none' && !selectedSpray) || (selectedSpray && selectedSpray.id === sp.id) ? '2px solid var(--primary-main)' : '1px solid var(--border-color)',
                      backgroundColor: (sp.id === 'none' && !selectedSpray) || (selectedSpray && selectedSpray.id === sp.id) ? '#00b56605' : 'transparent',
                      padding: '1rem 1.25rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      position: 'relative'
                    }}
                  >
                    <div>
                      <h4 style={{ color: 'var(--primary-deep)', fontSize: '0.95rem', fontWeight: 700 }}>{sp.name}</h4>
                    </div>
                    <div>
                      <span style={{ fontWeight: 800, color: sp.price === 0 ? 'var(--text-muted)' : 'var(--primary-main)', marginRight: '1.5rem' }}>
                        {sp.price === 0 ? 'FREE' : `+₹${sp.price}`}
                      </span>
                      {((sp.id === 'none' && !selectedSpray) || (selectedSpray && selectedSpray.id === sp.id)) && (
                        <span style={{ backgroundColor: 'var(--primary-main)', color: '#FFF', borderRadius: '50%', width: '18px', height: '18px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', verticalAlign: 'middle' }}>
                          <Check size={10} />
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button className="btn btn-secondary" onClick={() => setActiveStep(2)}>Back</button>
                <button className="btn btn-primary" onClick={() => setActiveStep(4)}>Next Step: Write Message <ArrowRight size={16} /></button>
              </div>
            </motion.div>
          )}

          {/* Step 4 Content: Write Message */}
          {activeStep === 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-deep)' }}>Personalize with a Handwritten Garden Card</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="flowering-grid">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--primary-deep)', textTransform: 'uppercase' }}>Recipient Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Priyanshi"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--primary-deep)', textTransform: 'uppercase' }}>Sender Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ayush"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--primary-deep)', textTransform: 'uppercase' }}>Your Message on the Card</label>
                  <textarea
                    rows={4}
                    placeholder="Wishing you a beautiful year ahead! May your garden and happiness keep growing 🌱"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)', resize: 'vertical' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button className="btn btn-secondary" onClick={() => setActiveStep(3)}>Back</button>
                <button className="btn btn-primary" onClick={handleAddGiftBoxToCart}>
                  Add Gift Box to Cart • ₹{totalCalculatedPrice}
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Column: Live Gift Box Preview */}
        <div style={{ position: 'sticky', top: '100px' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-deep)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Gift Box Preview</h3>
          
          <div style={{
            background: 'linear-gradient(135deg, #FDFCF7 0%, #F5F2E9 100%)',
            border: '2.5px dashed var(--border-color)',
            borderRadius: '12px',
            padding: '1.75rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            
            {/* Box graphic */}
            <div style={{ display: 'inline-flex', width: '70px', height: '70px', borderRadius: '50%', backgroundColor: 'var(--primary-deep)', color: 'var(--highlight-yellow)', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', boxShadow: '0 4px 10px rgba(11,76,54,0.15)' }}>
              <Gift size={32} />
            </div>

            <h4 style={{ color: 'var(--primary-deep)', fontSize: '1.25rem', fontWeight: 800 }}>Ourmaali Gift Box</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>Custom Hand-Wrapped Bundle</p>

            {/* Selected options breakdown */}
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.85rem', borderTop: '1px solid rgba(11,76,54,0.08)', borderBottom: '1px solid rgba(11,76,54,0.08)', padding: '1rem 0', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>1. Plant choice:</span>
                <strong style={{ color: 'var(--primary-deep)' }}>{selectedPlant.name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>2. Premium pot:</span>
                <strong style={{ color: 'var(--primary-deep)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: selectedPot.color }} />
                  {selectedPot.name}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>3. Care spray:</span>
                <strong style={{ color: selectedSpray ? 'var(--primary-main)' : 'var(--text-muted)' }}>
                  {selectedSpray ? selectedSpray.name : 'No spray add-on'}
                </strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', borderTop: '1.5px dashed rgba(11,76,54,0.05)', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Personal Card:</span>
                <div style={{ backgroundColor: '#FFF', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '0.5rem 0.75rem', fontSize: '0.75rem', minHeight: '60px', color: '#4A1E3E', fontStyle: 'italic', position: 'relative' }}>
                  {giftNote ? `"${giftNote}"` : 'Write a card message in Step 4...'}
                  <div style={{ fontSize: '0.65rem', marginTop: '0.35rem', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {senderName ? `From: ${senderName}` : ''} {recipientName ? `To: ${recipientName}` : ''}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtotal calculation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-deep)' }}>Total Value:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary-main)' }}>₹{totalCalculatedPrice}</span>
            </div>

            <button
              onClick={handleAddGiftBoxToCart}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Add Gift Box to Cart
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'center', marginTop: '0.85rem', color: 'var(--text-muted)', fontSize: '0.65rem' }}>
              <Info size={12} />
              <span>Includes Free Premium Gift Wrap in Indore</span>
            </div>
          </div>
        </div>

      </div>

      {/* Info/Warning alert box */}
      <div style={{
        marginTop: '3rem',
        padding: '1.25rem',
        borderRadius: '8px',
        backgroundColor: '#fed02f1a',
        border: '1px solid #fed02f33',
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'flex-start'
      }}>
        <AlertCircle size={20} style={{ color: 'var(--primary-deep)', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-deep)', margin: 0 }}>Gifting Delivery Note</h4>
          <p style={{ fontSize: '0.75rem', color: '#0b4c36cc', marginTop: '0.2rem', lineHeight: 1.5 }}>
            To deliver to a different address than your billing address, please toggle "Ship to a different address" during Checkout. Hand-delivery is available within Indore municipal limits. For other cities in India, items are wrapped separately inside safety inserts to prevent transit damage.
          </p>
        </div>
      </div>

    </div>
  );
};
