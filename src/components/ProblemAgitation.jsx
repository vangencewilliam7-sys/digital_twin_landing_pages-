import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  SkillsIcon, 
  WarningIcon, 
  ShieldIcon,
  DashboardIcon,
  BrainIcon
} from './ui/SparkleIcons';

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
      aspectRatio: '1/1', 
      overflow: 'hidden',
      borderRadius: '32px',
      border: '1px solid var(--border-color)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ width: '100%', height: '100%' }}
        >
          <img 
            src={images[index]} 
            alt={`Slide ${index}`} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
            pointerEvents: 'none'
          }} />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div style={{ 
        position: 'absolute', 
        bottom: '30px', 
        right: '30px', 
        display: 'flex', 
        gap: '0.75rem',
        zIndex: 10
      }}>
        <button 
          onClick={prev}
          className="glass-card"
          style={{ 
            background: 'rgba(255,255,255,0.2)', 
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)', 
            width: '44px', 
            height: '44px', 
            borderRadius: '50%', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={next}
          className="glass-card"
          style={{ 
            background: 'rgba(255,255,255,0.2)', 
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)', 
            width: '44px', 
            height: '44px', 
            borderRadius: '50%', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const ProblemAgitation = () => {
  const photos = [
    '/assets/trap_1.png',
    '/assets/trap_2.png',
    '/assets/trap_3.png',
    '/assets/trap_4.png'
  ]; 

  return (
    <section id="trap" className="section-padding" style={{ background: '#ffffff', position: 'relative' }}>
      <div className="container">
        <div className="content-block">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '8rem', alignItems: 'center' }}>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div style={{ color: 'var(--theme-amber)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontWeight: 700, fontSize: 'var(--text-sm)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <SkillsIcon size={16} />
                <span>The Friction Point</span>
              </div>
              <h2 style={{ fontSize: 'var(--text-5xl)', marginBottom: '2.5rem', lineHeight: 1.1 }}>
                The Liability Trap: <br />
                <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>The Cost of Physical Limits.</span>
              </h2>
              
              <p className="text-constrained" style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.7 }}>
                You spent years building your reputation. Now, you’ve reached the "Physical Cap"—there are only so many hours in a day, and only one of you.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {[
                  { icon: DashboardIcon, color: 'var(--theme-blue)', title: "The Revenue Ceiling", desc: "Your growth is tethered to your physical presence. When you stop, the revenue stops." },
                  { icon: BrainIcon, color: 'var(--theme-amber)', title: "The Hallucination Gamble", desc: "Standard AI agents are 'probabilistic' guessers. One wrong recommendation could destroy your credibility instantly." },
                  { icon: ShieldIcon, color: 'var(--theme-red)', title: "Strict Liability", desc: "If a bot gives bad advice, the liability rests entirely on you. You need a twin that follows your logic, not probability." }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <div style={{ 
                      minWidth: '48px', 
                      height: '48px', 
                      background: 'white', 
                      borderRadius: '12px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: item.color,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                      border: '1px solid var(--border-color)'
                    }}>
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: 'var(--text-lg)' }}>{item.title}</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.5 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}
            >
              <div style={{ position: 'relative' }}>
                <div style={{ 
                  position: 'absolute', 
                  top: '-20px', 
                  right: '-20px', 
                  width: '100%', 
                  height: '100%', 
                  border: '2px solid var(--theme-amber)', 
                  borderRadius: '32px', 
                  opacity: 0.1,
                  zIndex: -1 
                }} />
                <ImageCarousel images={photos} />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemAgitation;
