import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  const [dots, setDots] = useState('');
  const [isHoveringBilly, setIsHoveringBilly] = useState(false);

  // Animated dots for "Loading..."
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="auth-layout" style={{ zIndex: 1000, position: 'fixed', inset: 0 }}>
      {/* Background with geometric shapes and animated color (just like Auth screen) */}
      <div className="auth-bg-layer">
        <div className="auth-geometric-shape shape-1" />
        <div className="auth-geometric-shape shape-2" />
        <div className="auth-geometric-shape shape-3" />
      </div>

      {/* Frosted Glass Container */}
      <div className="auth-card" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        padding: '50px 60px',
        zIndex: 10
      }}>
        
        {/* Cartoon Scene Container */}
        <div style={{ position: 'relative', width: '200px', height: '220px' }}>
          
          {/* Printer SVG */}
          <motion.svg 
            width="160" height="80" viewBox="0 0 160 80" fill="none" 
            style={{ position: 'absolute', bottom: 0, left: 20, zIndex: 20 }}
            animate={{ scale: [1, 1.02, 1, 1.02, 1] }}
            transition={{ duration: 1.5, times: [0, 0.2, 0.4, 0.6, 1] }} // Printer shaking while printing
          >
            {/* Floor shadow */}
            <ellipse cx="80" cy="75" rx="70" ry="5" fill="rgba(0,0,0,0.1)" />
            {/* Printer body */}
            <rect x="10" y="30" width="140" height="45" rx="12" fill="white" stroke="var(--clr-text-secondary)" strokeWidth="5" />
            <path d="M10 55 Q80 65 150 55" stroke="var(--clr-text-secondary)" strokeWidth="2" fill="none" opacity="0.3" />
            
            {/* Printing Paper Slot (Top) */}
            <rect x="30" y="28" width="100" height="6" rx="3" fill="#1E293B" />
            
            {/* Paper Output Tray (Front) */}
            <path d="M40 75 H120 L130 80 H30 Z" fill="#E2E8F0" />
            
            {/* Blinking Printer Buttons */}
            <motion.circle 
              cx="120" cy="45" r="4" fill="var(--clr-success)" 
              animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.3, repeat: Infinity }}
            />
            <motion.circle 
              cx="135" cy="45" r="4" fill="var(--clr-accent)" 
              animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.5, repeat: Infinity }}
            />
            {/* Vent / Details */}
            <rect x="25" y="42" width="40" height="6" rx="3" fill="var(--clr-border)" />
          </motion.svg>

          {/* Billy Container (Overflow Hidden at bottom to simulate coming out of the slot) */}
          <div 
            style={{
              position: 'absolute',
              bottom: '48px', // Precisely aligned with the printer's top slot (y=28)
              left: '30px',
              width: '140px',
              height: '200px', // Tall enough for jump
              overflow: 'hidden',
              zIndex: 15,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-end',
              cursor: 'pointer'
            }}
            onMouseEnter={() => setIsHoveringBilly(true)}
            onMouseLeave={() => setIsHoveringBilly(false)}
          >
            {/* Billy the Mascot */}
            <motion.div
              animate={{ 
                y: [130, 90, 40, 0, -40, 0, -15, 0], // Print slowly -> Jump -> Land -> Small Bounce
                scaleY: [1, 1, 1, 1.1, 0.9, 1.05, 0.95, 1], // Squash & Stretch
                scaleX: [1, 1, 1, 0.9, 1.1, 0.95, 1.05, 1]
              }}
              transition={{ 
                duration: 3.6, 
                times: [0, 0.2, 0.4, 0.65, 0.8, 0.9, 0.95, 1], 
                ease: "easeInOut"
              }}
              style={{ width: '100px', height: '130px', transformOrigin: 'bottom center' }}
            >
              <svg width="100" height="130" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Main Body */}
                <rect x="10" y="10" width="80" height="110" rx="12" fill="white" stroke="var(--clr-primary)" strokeWidth="6" />
                
                {/* Document Lines */}
                <path d="M25 35H75" stroke="var(--clr-primary-light)" strokeWidth="6" strokeLinecap="round" />
                <path d="M25 55H60" stroke="var(--clr-primary-light)" strokeWidth="6" strokeLinecap="round" />
                
                {/* Blinking Eyes (closes on hover) */}
                <motion.g 
                  animate={isHoveringBilly ? { scaleY: 0.1 } : { scaleY: [1, 1, 0.1, 1, 1] }} 
                  transition={isHoveringBilly ? { duration: 0.1 } : { duration: 3, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1], ease: "linear" }} 
                  style={{ transformOrigin: "50px 80px" }}
                >
                  <circle cx="35" cy="80" r="5" fill="var(--clr-text)" />
                  <circle cx="65" cy="80" r="5" fill="var(--clr-text)" />
                  <circle cx="33" cy="78" r="2" fill="white" />
                  <circle cx="63" cy="78" r="2" fill="white" />
                </motion.g>
                
                {/* Happy Smile */}
                <path d="M42 95C46 100 54 100 58 95" stroke="var(--clr-accent)" strokeWidth="5" strokeLinecap="round" />
                
                {/* Round Rosy Cheeks */}
                <circle cx="23" cy="86" r="4.5" fill="var(--clr-accent)" opacity="0.3" />
                <circle cx="77" cy="86" r="4.5" fill="var(--clr-accent)" opacity="0.3" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Playful Loading Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            marginTop: '24px',
            fontFamily: 'var(--font-heading)',
            fontSize: '24px',
            fontWeight: '800',
            color: 'var(--clr-text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px'
          }}
        >
          <span>Printing EasyBill</span>
          <span style={{ width: '30px', textAlign: 'left', color: 'var(--clr-primary)' }}>{dots}</span>
        </motion.div>

        {/* Cartoon Style Progress Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            marginTop: '20px',
            width: '220px',
            height: '14px',
            backgroundColor: 'var(--clr-surface-hover)',
            border: '1px solid var(--clr-border)',
            borderRadius: '999px',
            overflow: 'hidden',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
          }}
        >
          {/* Animated Bar */}
          <motion.div 
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3.5, ease: "circOut" }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--clr-primary-light), var(--clr-primary))',
              borderRadius: '999px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Shine effect on progress bar */}
            <motion.div
              animate={{ x: ['-100%', '300%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                width: '50%'
              }}
            />
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
