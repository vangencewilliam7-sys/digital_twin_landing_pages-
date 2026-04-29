import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';

const Hooklines = [
  {
    title: "Scale Your Influence, Not Your Liability.",
    sub: "Deploy a digital twin that mirrors your judgment, not just your voice. Infinite scale without risking the reputation you spent years building."
  },
  {
    title: "Infinite Expertise. Zero Reputation Risk.",
    sub: "The first deterministic platform for professionals who refuse to leave their credibility to chance or unverified AI behavior."
  },
  {
    title: "Your Professional Judgment, Autonomously Deployed.",
    sub: "A high-fidelity parallel of your expertise, built on a deterministic skeleton that executes only what you authorize."
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % Hooklines.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div className="container">
        <div style={{ maxWidth: '900px' }}>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.5rem 1rem', 
              borderRadius: '30px', 
              background: 'rgba(59, 130, 246, 0.1)', 
              border: '1px solid rgba(59, 130, 246, 0.2)',
              color: 'var(--accent-color)',
              fontSize: '0.85rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '2rem'
            }}>
            <ShieldCheck size={16} />
            <span>Built for High-Liability Professionals</span>
          </motion.div>

          <div style={{ minHeight: '300px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="gradient-text" style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                  {Hooklines[index].title}
                </h1>
                <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '650px', lineHeight: 1.6 }}>
                  {Hooklines[index].sub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Clone Your Expertise
              <ArrowRight size={20} />
            </button>
            <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              View Safety Framework
            </button>
          </div>
        </div>
      </div>
      
      {/* Background Architectural Grid Lines */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent 0%, rgba(37, 99, 235, 0.03) 100%)',
        opacity: 1,
        zIndex: -1,
        pointerEvents: 'none',
        maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
      }}>
        {/* Simple schematic grid lines */}
        <div style={{ width: '100%', height: '100%', backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
    </section>
  );
};

export default Hero;
