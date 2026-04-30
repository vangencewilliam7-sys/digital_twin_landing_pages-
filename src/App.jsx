import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemAgitation from './components/ProblemAgitation';
import TheGapGrid from './components/TheGapGrid';
import InternalSkeleton from './components/InternalSkeleton';
import ReputationGuardrails from './components/ReputationGuardrails';
import SocialProof from './components/SocialProof';

const Footer = () => (
  <footer className="section-padding" style={{ borderTop: '1px solid var(--border-color)', background: 'white' }}>
    <div className="container">
      <div className="content-block">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '5rem', marginBottom: '6rem' }}>
          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Expert Digital Twin</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              The professional standard for autonomous expertise. Building the bridge between human judgment and infinite scale through deterministic logic.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: 'var(--text-xs)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-primary)' }}>The Architecture</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li>Knowledge Hub RAG</li>
              <li>Deterministic Routing</li>
              <li>JSON-Schema Validation</li>
              <li>Stateful Human-in-the-loop</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: 'var(--text-xs)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-primary)' }}>Resources</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li>Safety Whitepaper</li>
              <li>Expert Integration Guide</li>
              <li>Liability Framework</li>
              <li>Developer API</li>
            </ul>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            © 2026 Expert Digital Twin Platform. All rights reserved. Built for high-liability professionals.
          </p>
          <div style={{ display: 'flex', gap: '2.5rem' }}>
            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>Privacy Protocol</a>
            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>Liability Terms</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <main>
      <Navbar />
      <div id="philosophy"><Hero /></div>
      <SocialProof />
      <div id="trap"><ProblemAgitation /></div>
      <div id="gap"><TheGapGrid /></div>
      <div id="skeleton"><InternalSkeleton /></div>
      <div id="guarantee"><ReputationGuardrails /></div>
      <Footer />
    </main>
  );
}

export default App;
