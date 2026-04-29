import React from 'react';
import { motion } from 'framer-motion';
import { EyeOff, Layers, ZapOff, CheckCircle2, XCircle } from 'lucide-react';

const GapCard = ({ title, problem, solution, icon: Icon }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card" 
    style={{ padding: '2.5rem', height: '100%' }}
  >
    <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
      <Icon size={32} />
    </div>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{title}</h3>
    
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <XCircle size={18} color="#ef4444" style={{ marginTop: '3px', shrink: 0 }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          <strong>The Standard AI Gap:</strong> {problem}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <CheckCircle2 size={18} color="var(--security-teal)" style={{ marginTop: '3px', shrink: 0 }} />
        <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
          <strong>Our Deterministic Core:</strong> {solution}
        </p>
      </div>
    </div>
  </motion.div>
);

const MarketGaps = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }} className="gradient-text">Why Standard AI Fails the Expert</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
            Large Language Models are creative writers by design. For a professional, creativity is a liability. Accuracy is the only currency.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <GapCard 
            title="The 'Black Box' Opacity"
            icon={EyeOff}
            problem="Standard bots don't tell you *why* they gave an answer. You can't audit the reasoning until the damage is done."
            solution="Complete traceability. Every output is linked to a specific verified node in your Knowledge Hub."
          />
          <GapCard 
            title="The Context Wall"
            icon={Layers}
            problem="Generic AI fails to distinguish between 'Base Knowledge' and 'Edge Cases' that require specific, nuanced rules."
            solution="Multi-layer routing that knows when to follow the script and when the situation demands a specific rule-set."
          />
          <GapCard 
            title="The Automation Cliff"
            icon={ZapOff}
            problem="Most agents are all-or-nothing. They try to resolve everything, often guessing when they should have stopped."
            solution="Dynamic state tracking that pauses the twin when complexity exceeds guardrails—inviting you back in exactly when needed."
          />
        </div>
      </div>
    </section>
  );
};

export default MarketGaps;
