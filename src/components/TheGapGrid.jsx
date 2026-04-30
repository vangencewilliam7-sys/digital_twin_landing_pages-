import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, ShieldCheck } from 'lucide-react';
import { 
  BrainIcon, 
  GearIcon, 
  PersonaIcon, 
  ChatIcon, 
  WarningIcon 
} from './ui/SparkleIcons';

const gaps = [
  {
    icon: WarningIcon,
    title: "Operational Scaling",
    problem: <>Conventional firms are trapped in a <strong>linear death spiral</strong>. Every new client demands a 1:1 sacrifice of human hours, effectively capping your growth at the limit of your team’s exhaustion.</>,
    solution: <>The Expert Twin shatters the ceiling of manual effort. By digitizing institutional intelligence, it acts as a <strong>Force Multiplier</strong>—allowing you to scale infinitely while your competitors remain anchored to the clock.</>,
    color: "#8b5cf6",
    bgColor: "#f5f3ff"
  },
  {
    icon: BrainIcon,
    title: "Intelligence Retention",
    problem: <>Elite knowledge is often locked in <strong>human silos</strong>. When top talent departs, they take years of institutional intuition with them, leaving your firm hollowed out and vulnerable.</>,
    solution: <>The Twin acts as a <strong>Deterministic Vault</strong>. It captures the nuance of expert judgment into a permanent, scalable asset that remains with the firm regardless of personnel shifts.</>,
    color: "#2563eb",
    bgColor: "#eff6ff"
  },
  {
    icon: GearIcon,
    title: "Judgment Optimization",
    problem: <>High-precision experts are often <strong>buried in administrative noise</strong>. Spending 80% of their time on repetitive clarification instead of the high-leverage 1% of creative strategy.</>,
    solution: <>Logic-bound systems handle the <strong>cognitive heavy lifting</strong>. Your Twin manages the baseline complexity, escalating only the most nuanced edge cases to your human team.</>,
    color: "#10b981",
    bgColor: "#ecfdf5"
  },
  {
    icon: PersonaIcon,
    title: "Authority Synthesis",
    problem: <>The pressure to maintain <strong>market relevance</strong> through manual content creation is a losing game. It leads to shallow output and terminal expert burnout.</>,
    solution: <>A single injection of expertise becomes <strong>Infinite Value</strong>. Your Twin synthesizes your core logic into hundreds of high-fidelity touchpoints without you ever lifting a pen.</>,
    color: "#f59e0b",
    bgColor: "#fffbeb"
  },
  {
    icon: ChatIcon,
    title: "Expert Latency",
    problem: <>In a high-velocity market, <strong>speed is authority</strong>. Bottlenecks in expert feedback stall client progress and burn your high-precision reputation in real-time.</>,
    solution: <>Instant, <strong>Zero-Latency Response</strong>. Your Twin provides high-fidelity logic 24/7, involving you only for the final 1% of high-liability approval.</>,
    color: "#ef4444",
    bgColor: "#fef2f2"
  }
];

const StackCard = ({ gap, index, total, progress }) => {
  const start = index / total;
  
  const scale = useTransform(progress, [start, (index + 1) / total], [1, 0.95]);

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      position: 'sticky', 
      top: 0,
      zIndex: index + 1
    }}>
      <motion.div
        style={{
          width: '95%',
          maxWidth: '900px',
          height: '500px',
          background: 'white',
          borderRadius: '32px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.12)',
          position: 'relative',
          overflow: 'hidden',
          scale,
          border: '1px solid rgba(0,0,0,0.05)'
        }}
      >
        {/* Top-Right Circle Accent */}
        <div style={{ 
          width: '100px', 
          height: '100px', 
          background: gap.color, 
          borderRadius: '50%', 
          position: 'absolute', 
          right: '-25px', 
          top: '-35px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          padding: '1.5rem',
          zIndex: 3
        }}>
          <p style={{ color: 'white', fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>0{index + 1}</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.4fr 0.6fr', 
          height: '100%',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Left Content - Top Aligned to prevent shifting */}
          <div style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: `${gap.color}15`, 
                color: gap.color, 
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {React.createElement(gap.icon, { size: 26 })}
              </div>
              <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, margin: 0, color: '#0f172a', letterSpacing: '-0.02em' }}>{gap.title}</h3>
            </div>

            {/* Fixed height or consistent margins for content blocks */}
            <div style={{ minHeight: '120px', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <Zap size={14} color="#ef4444" fill="#ef4444" />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 900, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.15em' }}>The Bottleneck</span>
              </div>
              <p style={{ color: '#475569', fontSize: 'var(--text-base)', lineHeight: 1.6, margin: 0 }}>
                {gap.problem}
              </p>
            </div>

            <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.08)', paddingTop: '2.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <ShieldCheck size={14} color="var(--accent-color)" fill="var(--accent-color)" opacity={0.2} />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Expert Resolution</span>
              </div>
              <p style={{ color: '#0f172a', fontSize: 'var(--text-base)', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
                {gap.solution}
              </p>
            </div>
          </div>

          {/* Right Visual Area */}
          <div style={{ 
            background: gap.bgColor, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Card Visual - Bespoke generated image for each card */}
            {(() => {
              const cardImages = [
                '/assets/gap_card_1_scaling.png',
                '/assets/gap_card_2_retention.png',
                '/assets/judgment_optimization_visual.png',
                '/assets/gap_card_4_synthesis.png',
                '/assets/gap_card_5_latency.png'
              ];
              return (
                <div style={{ 
                  position: 'absolute', 
                  inset: 0,
                  zIndex: 1,
                  overflow: 'hidden'
                }}>
                  <img 
                    src={cardImages[index]} 
                    alt={gap.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
              );
            })()}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const TheGapGrid = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} style={{ background: 'var(--bg-color)', position: 'relative' }}>
      <div className="container" style={{ paddingTop: '6rem', paddingBottom: '0' }}>
        <div style={{ maxWidth: '850px' }}>
          <h2 className="gradient-text" style={{ fontSize: 'var(--text-6xl)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 900, letterSpacing: '-0.03em' }}>
            The Expert [Stack]
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-xl)', lineHeight: 1.5, fontWeight: 400 }}>
            Architectural logic that decouples output from effort. 
            Explore the protocols that shatter the linear growth ceiling.
          </p>
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        {gaps.map((gap, i) => (
          <StackCard 
            key={i} 
            gap={gap} 
            index={i} 
            total={gaps.length} 
            progress={scrollYProgress} 
          />
        ))}
      </div>

      <div style={{ height: '10vh' }} />
    </section>
  );
};

export default TheGapGrid;
