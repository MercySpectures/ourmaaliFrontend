import React, { useState } from 'react';
import { Plus, Search, Package, HelpCircle, BookOpen, Droplets, Sun, Shovel, FlowerIcon, Truck, CheckCircle2, Clock } from 'lucide-react';

interface SupportPagesProps {
  initialTab?: 'faq' | 'care' | 'track';
}

export const SupportPages: React.FC<SupportPagesProps> = ({ initialTab = 'faq' }) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'care' | 'track'>(initialTab);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState<{ found: boolean; id: string } | null>(null);

  const faqItems = [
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
    },
    {
      q: 'Do you ship plants outside Indore?',
      a: 'We ship our plant care sprays, GrowTabs, and organic soils nationwide across India. However, live indoor plants are currently limited to Indore deliveries only to prevent transit stress and wilting.'
    },
    {
      q: 'Are your sprays toxic to cats or dogs?',
      a: 'No! All Ourmaali products are 100% natural, organic, and chemical-free. They are safe for children and pets. However, as a precaution, we suggest letting the sprayed leaves dry before allowing pets near them.'
    },
    {
      q: 'What is the shelf life of Ourmaali sprays?',
      a: 'All our liquid sprays (Hari Pankh, Jad Poshan, Phool Shakti, Rakshak) have a shelf life of 18 months from the date of manufacture. Store in a cool, dry place away from direct sunlight. Shake well before each use.'
    },
    {
      q: 'Can I mix multiple Ourmaali sprays together?',
      a: 'We recommend applying one spray at a time. You can alternate between sprays on different days — for example, use Hari Pankh on Monday and Rakshak on Thursday. This gives each formula time to absorb properly.'
    }
  ];

  const careGuides = [
    {
      icon: <Droplets size={24} />,
      title: 'Watering Best Practices',
      color: '#E3F2FD',
      iconColor: '#1976D2',
      tips: [
        'Check top 2 inches of soil — water only when dry',
        'Water thoroughly until it drains from the bottom hole',
        'Use room-temperature water, never ice-cold',
        'Reduce frequency in monsoon and winter seasons'
      ]
    },
    {
      icon: <Sun size={24} />,
      title: 'Light & Placement',
      color: '#FFF8E1',
      iconColor: '#F9A825',
      tips: [
        'Most foliage plants thrive in bright, indirect light',
        'Rotate pots 90° weekly for even growth',
        'Keep away from harsh direct afternoon sun',
        'South-facing windows with a sheer curtain work best'
      ]
    },
    {
      icon: <Shovel size={24} />,
      title: 'Soil & Aeration',
      color: '#EFEBE9',
      iconColor: '#6D4C41',
      tips: [
        'Loosen top soil every 15 days with a garden fork',
        'Use well-draining potting mix with perlite',
        'Add Ourmaali Vermicompost for organic nutrients',
        'Replace top 2 inches of soil every 6 months'
      ]
    },
    {
      icon: <FlowerIcon size={24} />,
      title: 'Repotting Guide',
      color: '#F3E5F5',
      iconColor: '#8E24AA',
      tips: [
        'Repot when roots circle the bottom or exit drainage holes',
        'Choose a pot 2 inches larger in diameter',
        'Water thoroughly 24 hours before repotting',
        'Don\'t fertilize for 2 weeks after repotting to prevent shock'
      ]
    }
  ];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId.trim()) return;
    setTrackResult({ found: trackId.startsWith('MAALI-'), id: trackId });
  };

  const trackingSteps = [
    { label: 'Order Placed', icon: <CheckCircle2 size={16} />, done: true },
    { label: 'Payment Confirmed', icon: <CheckCircle2 size={16} />, done: true },
    { label: 'Packed at Studio', icon: <Package size={16} />, done: true },
    { label: 'Out for Delivery', icon: <Truck size={16} />, done: true },
    { label: 'Delivered', icon: <CheckCircle2 size={16} />, done: false },
  ];

  return (
    <div className="section-padding container" style={{ minHeight: '60vh', marginTop: '2rem' }}>
      <div className="section-title-wrap text-center" style={{ marginBottom: '2rem' }}>
        <span className="badge" style={{ backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)', marginBottom: '0.5rem', display: 'inline-block' }}>Help Center</span>
        <h1 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Support & Resources</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '500px', margin: '0.5rem auto 0' }}>
          Everything you need to grow happy, healthy plants at home.
        </p>
      </div>

      {/* Tabs Row */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        <button
          className={`btn ${activeTab === 'faq' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('faq')}
          style={{ textTransform: 'none', gap: '0.4rem' }}
        >
          <HelpCircle size={16} /> FAQ Database
        </button>
        <button
          className={`btn ${activeTab === 'care' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('care')}
          style={{ textTransform: 'none', gap: '0.4rem' }}
        >
          <BookOpen size={16} /> Plant Care Guides
        </button>
        <button
          className={`btn ${activeTab === 'track' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('track')}
          style={{ textTransform: 'none', gap: '0.4rem' }}
        >
          <Package size={16} /> Track Order
        </button>
      </div>

      {/* ─── FAQ TAB ─── */}
      {activeTab === 'faq' && (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', color: 'var(--primary-deep)', fontWeight: 800 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {faqItems.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FFF',
                  borderRadius: '8px',
                  border: `1px solid ${openFaq === idx ? 'var(--primary-main)' : 'var(--border-color)'}`,
                  overflow: 'hidden',
                  transition: 'border-color 0.25s ease'
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1.25rem 1.5rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    gap: '1rem',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    color: 'var(--primary-deep)'
                  }}
                >
                  <span>{faq.q}</span>
                  <div style={{
                    transform: openFaq === idx ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
                    flexShrink: 0,
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    backgroundColor: openFaq === idx ? 'var(--primary-main)' : 'var(--bg-soft)',
                    color: openFaq === idx ? '#FFF' : 'var(--primary-main)'
                  }}>
                    <Plus size={14} />
                  </div>
                </button>
                {openFaq === idx && (
                  <div style={{
                    padding: '0 1.5rem 1.25rem 1.5rem',
                    fontSize: '0.85rem',
                    lineHeight: '1.7',
                    color: 'var(--text-muted)',
                    borderTop: '1px solid var(--border-color)'
                  }}>
                    <p style={{ paddingTop: '1rem' }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still need help? */}
          <div style={{
            marginTop: '2.5rem',
            padding: '2rem',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0B4C36, #0E6B4F)',
            color: '#FFF',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#FFF', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem' }}>Still need help?</h3>
            <p style={{ fontSize: '0.8rem', opacity: 0.85, marginBottom: '1rem' }}>
              Our Indore garden experts are available Mon–Sat, 9 AM – 7 PM.
            </p>
            <a href="https://wa.me/919755550866" target="_blank" rel="noopener noreferrer"
              className="btn" style={{ backgroundColor: '#25D366', color: '#FFF', borderRadius: '24px', padding: '0.6rem 1.5rem', fontSize: '0.85rem', fontWeight: 700, display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* ─── CARE GUIDES TAB ─── */}
      {activeTab === 'care' && (
        <div>
          <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', color: 'var(--primary-deep)', fontWeight: 800, textAlign: 'center' }}>Plant Care Essentials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }} className="featured-grid">
            {careGuides.map((guide, idx) => (
              <div key={idx} style={{
                backgroundColor: '#FFF',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {/* Card header with colored accent */}
                <div style={{
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  borderBottom: '1px solid var(--border-color)',
                  backgroundColor: guide.color
                }}>
                  <div className="flex-center" style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    backgroundColor: '#FFF', color: guide.iconColor, flexShrink: 0,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}>
                    {guide.icon}
                  </div>
                  <h3 style={{ color: 'var(--primary-deep)', fontSize: '1.05rem', fontWeight: 800 }}>{guide.title}</h3>
                </div>
                {/* Tips list */}
                <ul style={{ padding: '1.25rem 1.5rem', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {guide.tips.map((tip, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      <span style={{ color: 'var(--primary-main)', fontWeight: 700, flexShrink: 0, marginTop: '2px' }}>✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TRACK ORDER TAB ─── */}
      {activeTab === 'track' && (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '0.75rem', fontSize: '1.5rem', color: 'var(--primary-deep)', fontWeight: 800 }}>Track Your Order</h2>
          <p style={{ marginBottom: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Enter your unique Order ID (e.g. <code style={{ background: 'var(--bg-soft)', padding: '0.15rem 0.4rem', borderRadius: '4px', fontFamily: 'monospace', fontWeight: 700 }}>MAALI-114342</code>) from your email receipt.
          </p>

          <form onSubmit={handleTrackSubmit} style={{
            display: 'flex', gap: '0.5rem', marginBottom: '2rem',
            backgroundColor: '#FFF', padding: '0.5rem', borderRadius: '8px',
            border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)'
          }}>
            <input
              type="text"
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
              placeholder="Enter Order ID..."
              style={{
                flexGrow: 1,
                border: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '4px',
                backgroundColor: 'transparent',
                fontSize: '0.9rem'
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ gap: '0.35rem', borderRadius: '6px' }}>
              <Search size={16} /> Track
            </button>
          </form>

          {trackResult && trackResult.found && (
            <div style={{
              backgroundColor: '#FFF',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Order ID</p>
                  <p style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary-deep)' }}>{trackResult.id}</p>
                </div>
                <span className="badge" style={{ backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)' }}>
                  <Clock size={12} /> Out for Delivery
                </span>
              </div>

              {/* Visual stepper */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0', position: 'relative' }}>
                {trackingSteps.map((step, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                    {/* Connector line */}
                    {i > 0 && (
                      <div style={{
                        position: 'absolute',
                        top: '14px',
                        right: '50%',
                        width: '100%',
                        height: '3px',
                        backgroundColor: step.done ? 'var(--primary-main)' : 'var(--border-color)',
                        zIndex: 0
                      }} />
                    )}
                    {/* Circle */}
                    <div className="flex-center" style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      backgroundColor: step.done ? 'var(--primary-main)' : 'var(--bg-soft)',
                      color: step.done ? '#FFF' : 'var(--text-muted)',
                      border: step.done ? 'none' : '2px solid var(--border-color)',
                      position: 'relative',
                      zIndex: 1,
                      flexShrink: 0
                    }}>
                      {step.icon}
                    </div>
                    <p style={{
                      fontSize: '0.6rem',
                      fontWeight: step.done ? 700 : 400,
                      color: step.done ? 'var(--primary-deep)' : 'var(--text-muted)',
                      textAlign: 'center',
                      marginTop: '0.4rem',
                      lineHeight: '1.3'
                    }}>{step.label}</p>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(0,181,102,0.06)',
                border: '1px solid rgba(0,181,102,0.15)',
                fontSize: '0.8rem',
                color: 'var(--primary-deep)',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center'
              }}>
                <Truck size={18} style={{ color: 'var(--primary-main)', flexShrink: 0 }} />
                <span>Your delivery executive is on the way to your Indore location and will arrive within <strong>2 hours</strong>.</span>
              </div>
            </div>
          )}

          {trackResult && !trackResult.found && (
            <div style={{
              backgroundColor: '#FFF',
              borderRadius: '12px',
              border: '1px solid #FECACA',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📦</p>
              <h3 style={{ color: 'var(--primary-deep)', fontWeight: 800, marginBottom: '0.35rem' }}>Order Not Found</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                A valid tracking ID looks like <strong>MAALI-XXXXXX</strong>. Please check your email receipt and try again.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
