import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check, Shield, Award, Sprout } from 'lucide-react';

export const AboutContact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [messageData, setMessageData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMessageData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setMessageData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="section-padding" style={{ paddingTop: '3.5rem' }}>
      <div className="container">
        
        {/* Story Section */}
        <section style={{ marginBottom: '5rem' }}>
          <div className="section-title-wrap text-center" style={{ marginBottom: '3.5rem' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(0,181,102,0.1)', color: 'var(--primary-main)' }}>Our Roots & Mission</span>
            <h1 className="section-title" style={{ fontSize: '3.5rem', fontWeight: 800, marginTop: '0.5rem' }}>About Ourmaali</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '650px', margin: '0 auto' }}>
              Crafting organic plant nutrition and botanical protection formulas in Indore, M.P.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center',
            marginBottom: '4rem'
          }} className="gifting-layout-grid">
            <div>
              <h2 style={{ fontSize: '2rem', color: 'var(--primary-deep)', marginBottom: '1.25rem', fontWeight: 700 }}>
                Healing the Earth, One Balcony at a Time
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                Founded in <strong>Indore</strong>, Ourmaali is committed to pioneering chemical-free, 100% natural plant care science. We combine traditional botanical wisdom with organic chemistry to formulate solutions that protect and nourish your garden without harm.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7' }}>
                By leveraging active seaweed compounds, humic and fulvic acids, and neem-karanja protective concentrates, our products deliver commercial-grade nursery results directly to your home balcony pots. Feed your plants, heal the earth, and experience the joy of lush green growth with Ourmaali.
              </p>
            </div>
            
            <div style={{
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border-color)',
              aspectRatio: '1.4'
            }}>
              <img src="/images/soil.png" alt="Mixing soil media in Indore Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Three Core Brand Values */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            marginTop: '3rem'
          }} className="featured-grid">
            <div style={{ padding: '2rem', background: 'var(--bg-white)', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#00b56614', color: 'var(--primary-main)', margin: '0 auto 1rem auto' }}>
                <Shield size={22} />
              </div>
              <h4 style={{ color: 'var(--primary-deep)', fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>100% Non-Toxic</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>Zero synthetic chemicals. Formulated from premium botanical oils safe for kids and pets.</p>
            </div>

            <div style={{ padding: '2rem', background: 'var(--bg-white)', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#00b56614', color: 'var(--primary-main)', margin: '0 auto 1rem auto' }}>
                <Award size={22} />
              </div>
              <h4 style={{ color: 'var(--primary-deep)', fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Nursery Proven</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>Tested extensively inside commercial greenhouses around M.P. to ensure consistent results.</p>
            </div>

            <div style={{ padding: '2rem', background: 'var(--bg-white)', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#00b56614', color: 'var(--primary-main)', margin: '0 auto 1rem auto' }}>
                <Sprout size={22} />
              </div>
              <h4 style={{ color: 'var(--primary-deep)', fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Microbial Nutrition</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>Feeds the subterranean beneficial soil microbes, creating a living root ecosystem.</p>
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.1fr',
          gap: '3rem',
          alignItems: 'start'
        }}>
          {/* Left: Contact Info */}
          <div className="contact-info-panel" style={{ background: '#FFF', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div className="contact-header" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-deep)', fontWeight: 800, marginBottom: '0.5rem' }}>Get in Touch</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Have questions about dosage or plant care instructions? Reach out to our team in Indore directly.</p>
            </div>

            <div className="contact-details-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
              <div className="contact-card-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div className="contact-card-icon flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-soft)', color: 'var(--primary-main)', flexShrink: 0 }}>
                  <MapPin size={18} />
                </div>
                <div className="contact-card-text">
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-deep)', fontWeight: 700, margin: 0 }}>Indore Studio Nursery</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Banganga Main Road, Indore, Madhya Pradesh, India</p>
                </div>
              </div>

              <div className="contact-card-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div className="contact-card-icon flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-soft)', color: 'var(--primary-main)', flexShrink: 0 }}>
                  <Phone size={18} />
                </div>
                <div className="contact-card-text">
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-deep)', fontWeight: 700, margin: 0 }}>Call / WhatsApp</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    <a href="tel:+919752719475" style={{ textDecoration: 'underline', fontWeight: 700 }}>+91 97527 19475</a>
                    &nbsp;&nbsp;/&nbsp;&nbsp;
                    <a href="tel:+919399453286" style={{ textDecoration: 'underline', fontWeight: 700 }}>+91 93994 53286</a>
                  </p>
                </div>
              </div>

              <div className="contact-card-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div className="contact-card-icon flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-soft)', color: 'var(--primary-main)', flexShrink: 0 }}>
                  <Mail size={18} />
                </div>
                <div className="contact-card-text">
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-deep)', fontWeight: 700, margin: 0 }}>Email Queries</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    <a href="mailto:ourmaali.support@gmail.com" style={{ textDecoration: 'underline', fontWeight: 700 }}>ourmaali.support@gmail.com</a>
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    <a href="https://www.ourmaali.in" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, color: 'var(--primary-main)' }}>www.ourmaali.in</a>
                  </p>
                </div>
              </div>

              <div className="contact-card-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div className="contact-card-icon flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-soft)', color: 'var(--primary-main)', flexShrink: 0 }}>
                  <Clock size={18} />
                </div>
                <div className="contact-card-text">
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-deep)', fontWeight: 700, margin: 0 }}>Working Hours</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Mon - Sat: 9:00 AM - 7:00 PM (IST)</p>
                </div>
              </div>
            </div>

            {/* Google Map Iframe Embed */}
            <div className="map-card" style={{ height: '240px', overflow: 'hidden', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <iframe
                title="Ourmaali Studio Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14717.387140889218!2d75.84564805728362!3d22.752538188188164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd602f3bc17b%3A0xe5100062a4ad8a85!2sBanganga%2C%20Indore%2C%20Madhya%20Pradesh%20452015!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-panel" style={{ background: '#FFF', padding: '2.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-deep)', fontWeight: 800, marginBottom: '1.5rem' }}>Send Us a Message</h3>

            {formSubmitted ? (
              <div
                style={{
                  backgroundColor: 'rgba(0, 181, 102, 0.08)',
                  border: '1px solid var(--primary-main)',
                  padding: '2.5rem 2rem',
                  borderRadius: '12px',
                  textAlign: 'center',
                  color: 'var(--primary-deep)',
                }}
              >
                <div
                  className="flex-center"
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-main)',
                    color: 'var(--bg-white)',
                    margin: '0 auto 1.5rem auto',
                  }}
                >
                  <Check size={24} />
                </div>
                <h4 style={{ fontWeight: 800, fontSize: '1.2rem' }}>Message Sent Successfully!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.5' }}>
                  Thank you for writing. Our Indore garden advisory team will review your message and reply back within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="name" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-deep)', textTransform: 'uppercase' }}>Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your Name"
                    value={messageData.name}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="contact-email" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-deep)', textTransform: 'uppercase' }}>Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={messageData.email}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="message" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-deep)', textTransform: 'uppercase' }}>How can we help your garden?</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    style={{ borderRadius: '4px', resize: 'vertical', width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)' }}
                    placeholder="Describe your plant issues or ask about our nutritional products..."
                    value={messageData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', justifyContent: 'center' }}>
                  Send Message <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
