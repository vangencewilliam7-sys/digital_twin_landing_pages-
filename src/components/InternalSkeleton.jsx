import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { 
  KnowledgeIcon, 
  SkillsIcon, 
  DashboardIcon, 
  GlassBoxIcon 
} from './ui/SparkleIcons';

const CodeSnippet = ({ top, right, code, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 0.4, x: 0 }}
    transition={{ delay, duration: 1 }}
    style={{
      position: 'absolute',
      top,
      right,
      background: 'rgba(15, 23, 42, 0.05)',
      padding: '1rem',
      borderRadius: '8px',
      fontSize: '0.7rem',
      fontFamily: 'monospace',
      color: 'var(--text-secondary)',
      border: '1px solid rgba(15, 23, 42, 0.05)',
      zIndex: -1,
      pointerEvents: 'none'
    }}
  >
    <pre style={{ margin: 0 }}>{code}</pre>
  </motion.div>
);

const SkeletonPillar = ({ icon: Icon, title, description, label, index, progress }) => {
  // Each pillar lights up when the scroll progress reaches its threshold
  const threshold = (index) / 4;
  const isActive = useTransform(progress, [threshold, threshold + 0.1], [0, 1]);
  const scale = useTransform(progress, [threshold, threshold + 0.1], [0.8, 1]);

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'minmax(120px, 160px) 1fr', 
      gap: '4rem', 
      marginBottom: '10rem', 
      position: 'relative' 
    }}>
      <div style={{ textAlign: 'right', paddingTop: '0.5rem' }}>
        <motion.span 
          style={{ 
            fontSize: 'var(--text-xs)', 
            fontWeight: 800, 
            color: 'var(--theme-emerald)', 
            letterSpacing: '0.2em', 
            textTransform: 'uppercase',
            opacity: 0.5,
            fontFamily: 'var(--font-heading)',
            display: 'block'
          }}
        >
          Layer {index + 1}
        </motion.span>
        <h4 style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginTop: '0.5rem', fontWeight: 700 }}>{label}</h4>
      </div>

      <motion.div 
        style={{ 
          opacity: isActive,
          scale,
          padding: '3.5rem', 
          position: 'relative', 
          background: 'white',
          border: '1px solid var(--border-color)',
          borderRadius: '32px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.04)',
          zIndex: 2
        }}
      >
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
          <motion.div 
            style={{ 
              minWidth: '64px', 
              height: '64px', 
              background: 'var(--theme-emerald)', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 12px 24px rgba(16, 185, 129, 0.2)'
            }}
          >
            <Icon size={30} />
          </motion.div>
          <div>
            <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '1.5rem', color: '#0f172a', letterSpacing: '-0.02em' }}>{title}</h3>
            <p style={{ color: '#475569', fontSize: 'var(--text-lg)', lineHeight: 1.7, fontWeight: 400 }}>{description}</p>
          </div>
        </div>

        {/* Pulse effect when active */}
        <motion.div 
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '32px',
            border: '2px solid var(--theme-emerald)',
            opacity: isActive,
            pointerEvents: 'none'
          }}
          animate={{ scale: [1, 1.02, 1], opacity: [0, 0.2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Progress Node on the line */}
      <div style={{ 
        position: 'absolute', 
        left: 'calc(160px + 2rem - 8px)', 
        top: '32px', 
        zIndex: 5 
      }}>
        <motion.div 
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            background: 'white',
            border: '3px solid var(--border-color)',
            scale: scale
          }}
        >
          <motion.div 
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              background: 'var(--theme-emerald)',
              opacity: isActive,
              scale: isActive
            }}
          />
        </motion.div>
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
      icon: KnowledgeIcon,
      label: "Ingestion",
      title: "Knowledge Hub: Logic Injection",
      description: "We extract and inject your exact tactical knowledge. Unlike generic AI, the twin uses a strict RAG pipeline to retrieve only what you have verified. If it’s not in the logic hub, the twin doesn't guess."
    },
    {
      icon: SkillsIcon,
      label: "Execution",
      title: "Functional Constraints",
      description: "The twin cannot go 'rogue.' It is bound by specific tools that only execute via strict JSON payloads. Every action is a secure, backend-validated event within your authority."
    },
    {
      icon: DashboardIcon,
      label: "Logic",
      title: "Reputation-Safe Routing",
      description: "State-tracked workflows ensure every path follows your professional judgment. High-precision routing handles lead qualifying and triaging based on your exact rules."
    },
    {
      icon: GlassBoxIcon,
      label: "Oversight",
      title: "The Zero-Bypass Protocol",
      description: "When complexity exceeds guardrails, the twin pauses, preserves the state, and alerts you. You step in, approve or adjust, and the twin resumes with updated intelligence."
    }
  ];

  return (
    <section id="skeleton" ref={containerRef} style={{ position: 'relative', background: '#ffffff', overflow: 'hidden', paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div className="container">
        <div className="content-block">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: 'var(--text-xs)', 
              padding: '0.6rem 1.2rem', 
              borderRadius: '100px', 
              background: 'rgba(16, 185, 129, 0.08)', 
              marginBottom: '2rem',
              fontWeight: 900,
              color: 'var(--theme-emerald)',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              border: '1px solid rgba(16, 185, 129, 0.15)'
            }}>
              <Terminal size={14} />
              <span>System Architecture</span>
            </div>
            <h2 style={{ fontSize: 'var(--text-6xl)', marginBottom: '2rem', fontWeight: 900, letterSpacing: '-0.03em' }} className="gradient-text">
              Internal Skeleton [V1]
            </h2>
            <p className="text-constrained" style={{ color: 'var(--text-secondary)', margin: '0 auto', fontSize: 'var(--text-xl)', lineHeight: 1.6, maxWidth: '800px' }}>
              The deterministic infrastructure that ensures your Digital Twin remains a faithful, high-fidelity extension of your professional authority.
            </p>
          </div>

          <div style={{ maxWidth: '1050px', margin: '0 auto', position: 'relative' }}>
            {/* Background Code Snippets */}
            <CodeSnippet top="0%" right="-5%" code={`{ "logic": "deterministic",\n  "rag": "strict",\n  "access": "verified" }`} delay={0.2} />
            <CodeSnippet top="35%" right="-10%" code={`function validateReputation(action) {\n  return rules.check(action);\n}`} delay={0.4} />
            <CodeSnippet top="70%" right="-5%" code={`GET /v1/knowledge-hub\nAuthorization: Bearer expert_key`} delay={0.6} />

            {/* Schematic backbone line - UPGRADED */}
            <div style={{ 
              position: 'absolute', 
              left: 'calc(160px + 2rem - 1px)', 
              top: '0', 
              bottom: '0', 
              width: '2px', 
              background: 'rgba(15, 23, 42, 0.05)',
              zIndex: 0
            }}>
              <motion.div 
                style={{ 
                  height: '100%', 
                  width: '100%', 
                  background: 'linear-gradient(to bottom, var(--theme-emerald), var(--security-teal))', 
                  scaleY: springProgress, 
                  originY: 0,
                  boxShadow: '0 0 40px rgba(16, 185, 129, 0.3)'
                }} 
              >
                {/* Glowing Leading Edge (Scanner Tip) */}
                <motion.div 
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '-4px',
                    width: '10px',
                    height: '60px',
                    background: 'linear-gradient(to bottom, transparent, var(--theme-emerald))',
                    filter: 'blur(4px)',
                    opacity: useTransform(springProgress, [0, 0.05], [0, 1])
                  }}
                />
              </motion.div>
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              {pillars.map((pillar, index) => (
                <SkeletonPillar 
                  key={index} 
                  {...pillar} 
                  index={index} 
                  progress={springProgress} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternalSkeleton;
