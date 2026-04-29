import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  FileText, 
  MessageSquare, 
  Activity 
} from 'lucide-react';

const GapSlice = ({ icon: Icon, title, description, badge, isActive, onHover, bgImage }) => {
  return (
    <motion.div
      onMouseEnter={onHover}
      style={{
        flex: isActive ? 4 : 1,
        minWidth: '0',
        height: '600px',
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        borderRadius: '20px',
        transition: 'flex 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        background: isActive ? 'var(--surface-color)' : 'var(--surface-lighter)',
        border: '1px solid var(--border-color)',
        boxShadow: isActive ? '0 20px 40px rgba(0,0,0,0.05)' : 'none'
      }}
    >
      {/* Background Image with Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: isActive ? 0.15 : 0.05,
        transition: 'opacity 0.6s ease',
        zIndex: 0
      }} />

      {/* Background Subtle Gradient */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: isActive ? 'linear-gradient(180deg, rgba(37, 99, 235, 0.03) 0%, transparent 100%)' : 'none',
        zIndex: 1
      }} />

      <div style={{
        padding: '2.5rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Icon & Badge Area */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: '2rem'
        }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            background: 'rgba(255,255,255,0.8)', 
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isActive ? 'var(--accent-color)' : 'var(--text-secondary)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            transition: 'all 0.3s'
          }}>
            <Icon size={24} />
          </div>
          
          {isActive && (
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ 
                padding: '0.4rem 0.8rem', 
                background: 'rgba(37, 99, 235, 0.1)', 
                color: 'var(--accent-color)',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.05em'
              }}
            >
              FRICTION: {badge}
            </motion.div>
          )}
        </div>

        {/* Content Area */}
        <div style={{ marginTop: 'auto' }}>
          <motion.h3 
            animate={{ 
              rotate: isActive ? 0 : -90,
              y: isActive ? 0 : -50,
              originX: 0
            }}
            style={{ 
              fontSize: isActive ? '1.8rem' : '1.25rem', 
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
              marginBottom: isActive ? '1rem' : '0'
            }}
          >
            {title}
          </motion.h3>

          {isActive && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '1.05rem', 
                lineHeight: 1.6,
                maxWidth: '400px'
              }}
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const TheGapGrid = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const gaps = [
    {
      icon: TrendingUp,
      title: "Operational Scaling",
      badge: "MANAGEMENT",
      bgImage: "/assets/gap1.png",
      description: "Traditional firms hit a ceiling where each new client increases manual workload 1:1. The Expert Twin breaks this tether, allowing you to scale without increasing your hours."
    },
    {
      icon: Users,
      title: "Engagement Churn",
      badge: "RETENTION",
      bgImage: "/assets/gap2.png",
      description: "Invisible churn happens when students or clients feel disconnected. Proactive engagement tracking ensures no one falls through the cracks, even when you're offline."
    },
    {
      icon: CreditCard,
      title: "Revenue Leakage",
      badge: "OPERATIONS",
      bgImage: "/assets/gap3.png",
      description: "Manual invoicing and billing follow-ups are a hidden drain on high-level talent. Automated, logic-driven systems handle the awkward operations of expertise."
    },
    {
      icon: FileText,
      title: "Content Burnout",
      badge: "CREATION",
      bgImage: "/assets/gap4.png",
      description: "Constant content creation is a treadmill. Leveraging existing tactical knowledge through a deterministic hub allows for infinite value delivery from a single injection."
    },
    {
      icon: MessageSquare,
      title: "Support Latency",
      badge: "LATENCY",
      bgImage: "/assets/gap5.png",
      description: "The support bottleneck stalls productivity. Your Twin handles repetitive, high-precision queries instantly, only involving you for nuanced, high-stakes decisions."
    },
    {
      icon: Activity,
      title: "Data Noise",
      badge: "CLARITY",
      bgImage: "/assets/gap6.png",
      description: "Raw data is meaningless without context. Meaningful progress tracking filtering allows you to see the true impact of your expertise across thousands of clients at once."
    }
  ];

  return (
    <section className="section-padding" style={{ background: '#fcfcfd' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }} className="gradient-text">
            Identifying The [Gap] in Native Expertise
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
            Hover over each friction point to see how standard professional workflows fail under pressure—and how the Expert Twin bridges the divide.
          </p>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          height: '600px',
          width: '100%',
          padding: '1rem'
        }}>
          {gaps.map((gap, i) => (
            <GapSlice 
              key={i} 
              {...gap} 
              isActive={activeIdx === i} 
              onHover={() => setActiveIdx(i)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheGapGrid;
