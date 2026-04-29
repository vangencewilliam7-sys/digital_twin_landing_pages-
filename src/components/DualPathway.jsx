import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, CheckCircle2 } from 'lucide-react';

const DualPathway = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }} className="gradient-text">Whom We Serve</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            A dual-path ecosystem designed to bridge the gap between world-class expertise and global demand.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {/* For Creators */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card" 
            style={{ padding: '3rem' }}
          >
            <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
              <UserPlus size={40} />
            </div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>For the Creators</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Professionals and experts looking to clone their workflow and scale their presence without burnout.
            </p>
            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
              {['24/7 Consultation Presence', 'Personalized Knowledge Vault', 'Secure Skill Delegation', 'Zero Time-Variable Scaling'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--security-teal)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Onboard as Expert
            </button>
          </motion.div>

          {/* For Consumers */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card" 
            style={{ padding: '3rem' }}
          >
            <div style={{ color: 'var(--security-teal)', marginBottom: '1.5rem' }}>
              <Search size={40} />
            </div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>For the Clients</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Individuals and enterprises seeking immediate, authentic access to top-tier verified professionals.
            </p>
            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
              {['Direct Expert Access', 'Verified Logic & Reasoning', 'Instant Action Execution', 'Immutable Consultation Records'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--security-teal)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              Browse Digital Twins
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DualPathway;
