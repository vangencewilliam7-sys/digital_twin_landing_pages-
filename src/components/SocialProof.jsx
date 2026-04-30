import React from 'react';
import { motion } from 'framer-motion';

const SocialProof = () => {
  const partners = [
    "META",
    "APPLE",
    "AMAZON",
    "NETFLIX",
    "GOOGLE"
  ];

  return (
    <div style={{ 
      padding: '3rem 0', 
      background: '#ffffff',
      borderTop: '1px solid var(--border-color)',
      borderBottom: '1px solid var(--border-color)',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ 
          fontSize: '0.75rem', 
          fontWeight: 700, 
          color: 'var(--text-secondary)', 
          letterSpacing: '0.15em', 
          textTransform: 'uppercase',
          marginBottom: '2rem'
        }}>
          Trusted by Top-Tier Advisory & Strategy Firms
        </p>
        
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: '4rem',
          alignItems: 'center',
          opacity: 0.6
        }}>
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                filter: 'grayscale(100%) opacity(70%)',
                transition: 'filter 0.3s ease',
                cursor: 'default'
              }}
              onMouseOver={(e) => {
                e.target.style.filter = 'grayscale(0%) opacity(100%)';
                e.target.style.color = 'var(--theme-purple)';
              }}
              onMouseOut={(e) => {
                e.target.style.filter = 'grayscale(100%) opacity(70%)';
                e.target.style.color = 'var(--text-primary)';
              }}
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialProof;
