import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, ShieldCheck, Cpu } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'The Trap', href: '#trap' },
    { name: 'The Gap', href: '#gap' },
    { name: 'Internal Skeleton', href: '#skeleton' },
    { name: 'Guarantee', href: '#guarantee' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      pointerEvents: 'none',
      paddingTop: scrolled ? '10px' : '20px',
      transition: 'padding 0.3s ease'
    }}>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'var(--theme-purple)',
          transformOrigin: '0%',
          scaleX: scrollYProgress,
          zIndex: 1001
        }}
      />
      
      <div className="container" style={{ pointerEvents: 'auto' }}>
        <div style={{
          background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(15, 23, 42, 0.1)',
          borderBottom: scrolled ? '1px solid rgba(15, 23, 42, 0.15)' : '1px solid rgba(15, 23, 42, 0.1)',
          borderRadius: '100px',
          padding: scrolled ? '0.6rem 1.2rem' : '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.08)' : '0 4px 15px rgba(0,0,0,0.04)',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                boxShadow: ["0 0 0px var(--accent-color)", "0 0 15px var(--accent-color)", "0 0 0px var(--accent-color)"]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              style={{ 
                width: '36px', 
                height: '36px', 
                background: 'var(--accent-color)', 
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
              <Cpu size={20} />
            </motion.div>
            <span style={{ letterSpacing: '-0.02em' }}>Expert Twin</span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-only">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 600, 
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                  fontFamily: 'var(--font-heading)',
                  padding: '0.5rem 1rem',
                  borderRadius: '50px'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = 'var(--text-primary)';
                  e.target.style.background = 'rgba(15, 23, 42, 0.04)';
                }}
                onMouseOut={(e) => {
                  e.target.style.color = 'var(--text-secondary)';
                  e.target.style.background = 'transparent';
                }}
              >
                {link.name}
              </a>
            ))}
            <button className="btn btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem', borderRadius: '50px' }}>
              Build Your Twin
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="mobile-only" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            style={{
              position: 'absolute',
              top: '80px',
              left: '4%',
              right: '4%',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              padding: '2rem',
              borderRadius: '24px',
              border: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              zIndex: 999,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
            }}
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}
              >
                {link.name}
              </a>
            ))}
            <button className="btn btn-primary" style={{ justifyContent: 'center', borderRadius: '50px' }}>
              Build Your Twin
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: block !important; }
        }
        @media (min-width: 1025px) {
          .desktop-only { display: flex !important; }
          .mobile-only { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
