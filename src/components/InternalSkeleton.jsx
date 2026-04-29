import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Database, Binary, GitMerge, UserCheck } from 'lucide-react';

const SkeletonPillar = ({ icon: Icon, title, description, label, index, progress }) => {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'minmax(100px, 150px) 1fr', 
      gap: '3rem', 
      marginBottom: '6rem', 
      position: 'relative' 
    }}>
      <div style={{ textAlign: 'right', paddingTop: '0.5rem' }}>
        <span style={{ 
          fontSize: '0.75rem', 
          fontWeight: 700, 
          color: 'var(--accent-color)', 
          letterSpacing: '0.1em', 
          textTransform: 'uppercase',
          opacity: 0.6
        }}>
          Layer {index + 1}
        </span>
        <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{label}</h4>
      </div>

      <div className="glass-card" style={{ padding: '2.5rem', position: 'relative', borderLeft: '4px solid var(--accent-color)' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          <div style={{ 
            minWidth: '50px', 
            height: '50px', 
            background: 'rgba(59, 130, 246, 0.1)', 
            borderRadius: '10px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'var(--accent-color)'
          }}>
            <Icon size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const InternalSkeleton = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const pillars = [
    {
      icon: Database,
      label: "Ingestion",
      title: "Knowledge Hub: Injected Tactile Knowledge",
      description: "We extract and inject your exact tactical knowledge. Unlike generic AI, the twin uses a strict RAG pipeline to retrieve only what you have verified. If it’s not in the hub, the twin doesn't guess."
    },
    {
      icon: Binary,
      label: "Execution",
      title: "Skills Execution: Functional Tool Constraints",
      description: "The twin cannot go 'rogue.' It is bound by specific tools that only execute via strict JSON payloads. From booking appointments to database updates, every action is a secure, backend-validated event."
    },
    {
      icon: GitMerge,
      label: "Logic",
      title: "Workflow Routing: Reputation-Safe Decisioning",
      description: "State-tracked workflows ensure every path follows your professional judgment. High-precision routing handles lead qualifying, filtering, and patient triaging based on your exact rules."
    },
    {
      icon: UserCheck,
      label: "Oversight",
      title: "The Human-in-the-Loop Protocol",
      description: "Transparency in action. When complexity exceeds guardrails, the twin pauses, preserves the state, and alerts you. You step in, approve or adjust, and the twin resumes seamlessly."
    }
  ];

  return (
    <section ref={containerRef} className="section-padding" style={{ position: 'relative', background: 'var(--bg-color)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <div style={{ 
            display: 'inline-block', 
            fontSize: '0.8rem', 
            padding: '0.3rem 0.8rem', 
            borderRadius: '4px', 
            background: 'var(--surface-lighter)', 
            marginBottom: '1rem',
            fontWeight: 600,
            color: 'var(--accent-color)'
          }}>
            THE BLUEPRINT
          </div>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }} className="gradient-text">Opening the "Internal Skeleton"</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem' }}>
            We've stripped away the mystery. This is the deterministic architecture that ensures your Digital Twin remains a faithful extension of your reputation.
          </p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
          {/* Schematic backbone line */}
          <div style={{ 
            position: 'absolute', 
            left: 'calc(150px + 1.5rem - 1px)', 
            top: '0', 
            bottom: '0', 
            width: '2px', 
            background: 'var(--border-color)',
            zIndex: 0
          }}>
            <motion.div 
              style={{ 
                height: '100%', 
                width: '100%', 
                background: 'var(--accent-color)', 
                scaleY: springProgress, 
                originY: 0,
                boxShadow: '0 0 20px var(--accent-color)'
              }} 
            />
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {pillars.map((pillar, index) => (
              <SkeletonPillar key={index} {...pillar} index={index} progress={springProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternalSkeleton;
