import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Cpu, Sparkles } from 'lucide-react';

const Hooklines = [
  {
    title: <>Scale Your Influence, <br/><span className="gradient-text">Not Your Liability.</span></>,
    sub: "Deploy a digital twin that mirrors your judgment, not just your voice. Infinite scale without risking the reputation you spent years building."
  },
  {
    title: <>Infinite Expertise. <br/><span className="gradient-text">Zero Reputation Risk.</span></>,
    sub: "The first deterministic platform for professionals who refuse to leave their credibility to chance or unverified AI behavior."
  },
  {
    title: <>Your Professional Judgment, <br/><span className="gradient-text">Autonomously Deployed.</span></>,
    sub: "A high-fidelity parallel of your expertise, built on a deterministic skeleton that executes only what you authorize."
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % Hooklines.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={containerRef} className="section-padding" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '160px' }}>

      {/* Dynamic Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -1,
        overflow: 'hidden'
      }}>
        <motion.div
          style={{ y: y1 }}
          className="neural-lattice"
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, var(--bg-color) 80%)'
        }} />
      </div>

      <div className="container">
        <div className="hero-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '4rem', 
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          
          {/* Left Column — Text */}
          <div style={{ textAlign: 'left' }}>
            <div style={{ minHeight: '350px', position: 'relative', marginBottom: '2rem' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%' }}
                >
                  <h1 style={{ 
                    fontSize: 'clamp(2.5rem, 4vw, 4.5rem)', 
                    lineHeight: 1.08, 
                    marginBottom: '1.5rem',
                    color: 'var(--text-primary)'
                  }}>
                    {Hooklines[index].title}
                  </h1>
                  <p style={{ 
                    fontSize: 'var(--text-lg)', 
                    color: 'var(--text-secondary)', 
                    lineHeight: 1.6,
                    fontWeight: 400,
                    maxWidth: '540px'
                  }}>
                    {Hooklines[index].sub}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1rem', width: 'auto' }}>
                Clone Your Expertise
                <ArrowRight size={18} />
              </button>
              <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1rem', width: 'auto' }}>
                View Safety Framework
              </button>
            </motion.div>
          </div>

          {/* Right Column — Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(15, 23, 42, 0.15), 0 0 0 1px rgba(15, 23, 42, 0.08)',
              aspectRatio: '16/10'
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            >
              <source src="/assets/hero_video.mp4" type="video/mp4" />
            </video>
            {/* Subtle gradient overlay at the bottom */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '80px',
              background: 'linear-gradient(to top, rgba(15, 23, 42, 0.2), transparent)',
              pointerEvents: 'none'
            }} />
          </motion.div>
        </div>
      </div>

      <style>{`
        .neural-lattice {
          width: 100%;
          height: 120%;
          background-image: 
            radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.15) 1px, transparent 0);
          background-size: 60px 60px;
          position: absolute;
          top: -10%;
          left: 0;
        }
        
        .neural-lattice::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, var(--bg-color), transparent 20%, transparent 80%, var(--bg-color));
        }

        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
