import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Fingerprint, Lock, ShieldCheck } from 'lucide-react';

const ReputationGuardrails = () => {
  return (
    <section className="section-padding" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div className="glass-card" style={{ padding: '5rem', overflow: 'hidden', position: 'relative' }}>
          <div style={{ maxWidth: '750px', position: 'relative', zIndex: 1 }}>
            <div style={{ color: 'var(--security-teal)', marginBottom: '1.5rem' }}>
              <ShieldCheck size={48} />
            </div>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1.1 }} className="gradient-text">
              The Sovereign <br /> Reputation Guarantee.
            </h2>
            <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6 }}>
              We don't just provide an AI; we provide a liability shield. Our deterministic core ensures your Digital Twin never hallucinates, never guesses, and never steps outside the bounds of your professional licensing.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
              <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                <ShieldAlert style={{ color: 'var(--security-teal)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Liability Firewall</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Deterministic routing that prioritizes safety over conversational 'flair'.</p>
              </div>
              <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                <Fingerprint style={{ color: 'var(--security-teal)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Immutable Identity</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>The Twin is cryptographically linked to your verified professional persona.</p>
              </div>
              <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                <Lock style={{ color: 'var(--security-teal)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>JSON-Strict</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Functional tools only execute when every backend criterion is met.</p>
              </div>
            </div>
          </div>

          {/* Abstract Security Mesh visual */}
          <div style={{ 
            position: 'absolute', 
            right: '-15%', 
            top: '50%', 
            transform: 'translateY(-50%) rotate(-15deg)', 
            width: '600px', 
            height: '600px',
            opacity: 0.05,
            zIndex: 0,
            pointerEvents: 'none'
          }}>
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="var(--security-teal)" d="M44.7,-76.4C58.1,-69.2,70.1,-59.1,78.7,-46.5C87.4,-33.9,92.8,-17,91.8,-0.6C90.8,15.7,83.4,31.4,73.1,44.9C62.8,58.4,49.7,69.7,35.1,75.8C20.4,81.9,4.3,82.8,-11.9,79.8C-28.1,76.8,-44.4,69.9,-57.6,58.8C-70.8,47.7,-80.9,32.3,-84.9,15.6C-88.9,-1.1,-86.8,-19.1,-79.1,-34.7C-71.4,-50.2,-58.1,-63.3,-43,-69.8C-27.9,-76.3,-14,-76.2,0.4,-76.8C14.7,-77.4,29.4,-78.7,44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReputationGuardrails;
