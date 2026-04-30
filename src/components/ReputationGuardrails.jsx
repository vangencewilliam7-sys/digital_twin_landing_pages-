import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { 
  ShieldIcon, 
  PersonaIcon, 
  GearIcon 
} from './ui/SparkleIcons';

const ReputationGuardrails = () => {
  return (
    <section className="section-padding" style={{ background: 'var(--bg-color)', position: 'relative' }}>
      <div className="container">
        <div className="content-block">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card" 
            style={{ 
              padding: '5rem', 
              overflow: 'hidden', 
              position: 'relative',
              background: 'white',
              borderRadius: '40px',
              border: '1px solid var(--border-color)',
              boxShadow: '0 30px 60px rgba(15, 23, 42, 0.05)'
            }}
          >
            <div style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }}>
              <div style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--theme-purple)', 
                marginBottom: '2rem',
                background: 'rgba(139, 92, 246, 0.08)',
                padding: '0.6rem 1.2rem',
                borderRadius: '100px',
                fontSize: 'var(--text-xs)',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontFamily: 'var(--font-heading)'
              }}>
                <ShieldIcon size={16} />
                <span>Security Protocol v4.0</span>
              </div>
              
              <h2 style={{ fontSize: 'var(--text-5xl)', marginBottom: '2rem', lineHeight: 1.1 }} className="gradient-text">
                The Sovereign <br /> Reputation Guarantee.
              </h2>
              
              <p className="text-constrained" style={{ fontSize: 'var(--text-xl)', color: 'var(--text-secondary)', marginBottom: '4rem', lineHeight: 1.6, fontWeight: 400 }}>
                We don't just provide an AI; we provide a liability shield. Our deterministic core ensures your Digital Twin never hallucinates, never guesses, and never steps outside the bounds of your professional judgment.
              </p>
 
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '4rem' }}>
                {[
                  { icon: ShieldIcon, title: "Liability Firewall", desc: "Deterministic routing that prioritizes safety over conversational 'flair'." },
                  { icon: PersonaIcon, title: "Immutable Identity", desc: "The Twin is cryptographically linked to your verified professional persona." },
                  { icon: GearIcon, title: "JSON-Strict Tools", desc: "Functional tools only execute when every backend criterion is met." }
                ].map((item, i) => (
                  <div key={i} style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                      <item.icon style={{ color: 'var(--theme-purple)' }} size={22} />
                      <h4 style={{ color: 'var(--text-primary)', fontSize: 'var(--text-lg)', fontWeight: 700 }}>{item.title}</h4>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.6 }}>{item.desc}</p>
                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--theme-purple)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                      <CheckCircle2 size={14} />
                      <span>Verified Safety</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Abstract Background Elements */}
            <div style={{ 
              position: 'absolute', 
              right: '-10%', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              width: '500px', 
              height: '500px',
              opacity: 0.03,
              zIndex: 0,
              pointerEvents: 'none'
            }}>
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="var(--text-primary)" d="M44.7,-76.4C58.1,-69.2,70.1,-59.1,78.7,-46.5C87.4,-33.9,92.8,-17,91.8,-0.6C90.8,15.7,83.4,31.4,73.1,44.9C62.8,58.4,49.7,69.7,35.1,75.8C20.4,81.9,4.3,82.8,-11.9,79.8C-28.1,76.8,-44.4,69.9,-57.6,58.8C-70.8,47.7,-80.9,32.3,-84.9,15.6C-88.9,-1.1,-86.8,-19.1,-79.1,-34.7C-71.4,-50.2,-58.1,-63.3,-43,-69.8C-27.9,-76.3,-14,-76.2,0.4,-76.8C14.7,-77.4,29.4,-78.7,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReputationGuardrails;
