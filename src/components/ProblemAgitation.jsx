import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, ShieldX, ChevronLeft, ChevronRight } from 'lucide-react';

const ImageCarousel = ({ images }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="glass-card" style={{ 
      position: 'relative', 
      width: '100%', 
      aspectRatio: '5/6', 
      overflow: 'hidden',
      borderRadius: '24px',
      border: '1px solid var(--border-color)'
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%', height: '100%' }}
        >
          {images[index] ? (
            <img 
              src={images[index]} 
              alt={`Slide ${index}`} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          ) : (
            <div style={{ 
              width: '100%', 
              height: '100%', 
              background: 'var(--surface-lighter)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '1rem',
              color: 'var(--text-secondary)'
            }}>
              <ShieldX size={48} opacity={0.2} />
              <p style={{ fontSize: '0.9rem' }}>Waiting for Expert Photos...</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div style={{ 
        position: 'absolute', 
        bottom: '20px', 
        right: '20px', 
        display: 'flex', 
        gap: '0.5rem',
        zIndex: 10
      }}>
        <button 
          onClick={prev}
          style={{ 
            background: 'rgba(255,255,255,0.8)', 
            border: 'none', 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={next}
          style={{ 
            background: 'rgba(255,255,255,0.8)', 
            border: 'none', 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Indicators */}
      <div style={{ 
        position: 'absolute', 
        bottom: '20px', 
        left: '20px', 
        display: 'flex', 
        gap: '4px',
        zIndex: 10
      }}>
        {images.map((_, i) => (
          <div key={i} style={{ 
            width: i === index ? '24px' : '6px', 
            height: '6px', 
            borderRadius: '3px', 
            background: i === index ? 'var(--accent-color)' : 'rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease'
          }} />
        ))}
      </div>
    </div>
  );
};

const ProblemAgitation = () => {
  // Pass the newly added images from Docs folder
  const photos = [
    '/assets/slide1.png',
    '/assets/slide2.png',
    '/assets/slide3.png',
    '/assets/slide4.png',
    '/assets/slide5.png'
  ]; 

  return (
    <section className="section-padding" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '6rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', lineHeight: 1.2 }}>
              The Liability Trap: <br />
              <span style={{ color: 'var(--text-secondary)' }}>The Cost of Physical Limits.</span>
            </h2>
            
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              You spent years building your reputation. Now, you’ve reached the "Physical Cap"—there are only so many hours in a day, and only one of you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: '#ef4444', marginTop: '4px' }}><Clock size={20} /></div>
                <div>
                  <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>The Revenue Ceiling</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Your growth is tethered to your physical presence. When you stop, the revenue stops.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: '#f59e0b', marginTop: '4px' }}><AlertTriangle size={20} /></div>
                <div>
                  <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>The Hallucination Gamble</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Standard AI agents are "probabilistic" guessers. One wrong recommendation could destroy your credibility instantly.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: '#ef4444', marginTop: '4px' }}><ShieldX size={20} /></div>
                <div>
                  <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Strict Liability</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>If a bot gives bad advice, the liability rests entirely on you. You need a twin that follows your logic, not probability.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}
          >
            <ImageCarousel images={photos.length > 0 ? photos : [null, null, null]} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProblemAgitation;
