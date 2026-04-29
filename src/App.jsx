import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemAgitation from './components/ProblemAgitation';
import TheGapGrid from './components/TheGapGrid';
import InternalSkeleton from './components/InternalSkeleton';
import ReputationGuardrails from './components/ReputationGuardrails';

const Footer = () => (
  <footer className="section-padding" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-color)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Expert Digital Twin</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            The professional standard for autonomous expertise. Building the bridge between human judgment and infinite scale.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>The Architecture</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li>Knowledge Hub RAG</li>
            <li>Deterministic Routing</li>
            <li>JSON-Schema Validation</li>
            <li>Stateful Human-in-the-loop</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>Resources</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li>Safety Whitepaper</li>
            <li>Expert Integration Guide</li>
            <li>Liability Framework</li>
            <li>Developer API</li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          © 2026 Expert Digital Twin Platform. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Privacy Protocol</a>
          <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Liability Terms</a>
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
      <div id="trap"><ProblemAgitation /></div>
      <div id="gap"><TheGapGrid /></div>
      <div id="skeleton"><InternalSkeleton /></div>
      <div id="guarantee"><ReputationGuardrails /></div>
      <Footer />
    </main>
  );
}

export default App;
