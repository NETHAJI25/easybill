import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import './auth.css';

// Magic Cursor Trail Component (Smooth Distance-based Particle Spawner)
function CursorTrail() {
  const [trail, setTrail] = useState([]);
  
  useEffect(() => {
    let lastPos = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
      if (dist > 30) { // Spawn a particle every 30 pixels moved
        lastPos = { x: e.clientX, y: e.clientY };
        setTrail(prev => [...prev.slice(-15), { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY }]);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100 }}>
      <AnimatePresence>
        {trail.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 1, y: p.y, x: p.x }}
            animate={{ opacity: 0, scale: 0, y: p.y - 40, x: p.x + (Math.random() * 40 - 20), rotate: 90 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ position: 'absolute', top: -5, left: -5, width: '10px', height: '10px' }}
          >
            <svg viewBox="0 0 10 10" fill="var(--clr-accent)">
              <polygon points="5,0 10,5 5,10 0,5" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

import useAuthStore from '../../stores/useAuthStore';

export default function Auth() {
  const { login, signup } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isHoveringBilly, setIsHoveringBilly] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailLength, setEmailLength] = useState(0);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  
  const cardRef = useRef(null);

  const shouldCloseEyes = isHoveringBilly || showPassword;

  // Handlers
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length > 0 && password.length < 4) {
       setIsError(true);
       setErrorMsg('Password too short (min 4 chars)');
       setTimeout(() => setIsError(false), 1000);
       return;
    }
    
    try {
      setIsSuccess(true);
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (err) {
      setIsSuccess(false);
      setIsError(true);
      setErrorMsg(err.message || 'Authentication failed');
      setTimeout(() => setIsError(false), 3000);
    }
  };

  const handleMouseMove = (e) => {
    // Background Parallax
    const px = (e.clientX / window.innerWidth - 0.5) * 30;
    const py = (e.clientY / window.innerHeight - 0.5) * 30;
    document.documentElement.style.setProperty('--parallax-x', `${px}px`);
    document.documentElement.style.setProperty('--parallax-y', `${py}px`);

    // Card Spotlight
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty('--mouse-x', `${x}px`);
      cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    }
  };

  return (
    <div className="auth-layout" onMouseMove={handleMouseMove}>
      <CursorTrail />
      {/* Background with geometric shapes and animated color */}
      <div className="auth-bg-layer">
        <div className="auth-geometric-shape shape-1" />
        <div className="auth-geometric-shape shape-2" />
        <div className="auth-geometric-shape shape-3" />
      </div>



      {/* Success Blur Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(240, 242, 247, 0.7)', backdropFilter: 'blur(8px)', pointerEvents: 'none' }}
          />
        )}
      </AnimatePresence>

      {/* Billy Peeking from the Bottom! (Flies to center on success) */}
      <motion.div
        layout
        style={{
          position: 'fixed',
          zIndex: isSuccess ? 1000 : 20,
          cursor: 'pointer',
          ...(isSuccess 
              ? { top: '50%', left: '50%', marginTop: '-117px', marginLeft: '-90px' } 
              : { bottom: '-280px', right: '20px' })
        }}
        onMouseEnter={() => setIsHoveringBilly(true)}
        onMouseLeave={() => setIsHoveringBilly(false)}
        initial={{ y: 0, scale: 1 }}
        animate={{ 
          y: isSuccess ? 0 : -260,
          scale: isSuccess ? 1.6 : 1,
          rotate: isError ? [0, 6, -6, 6, -6, 0] : [0, 3, -3, 0]
        }}
        transition={{ 
          layout: { type: 'spring', damping: 28, stiffness: 55 },
          y: { delay: isSuccess ? 0 : 0.5, type: 'spring', damping: 15, stiffness: 60 },
          scale: { type: 'spring', damping: 28, stiffness: 55 },
          rotate: isError ? { duration: 0.4 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
        }}
      >
        <svg width="180" height="234" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Body */}
          <rect x="10" y="10" width="80" height="110" rx="12" fill="white" stroke="var(--clr-primary)" strokeWidth="6" />
          
          {/* Document Lines */}
          <path d="M25 35H75" stroke="var(--clr-primary-light)" strokeWidth="6" strokeLinecap="round" />
          <path d="M25 55H60" stroke="var(--clr-primary-light)" strokeWidth="6" strokeLinecap="round" />
          
          {/* Approved Stamp */}
          <AnimatePresence>
            {isSuccess && (
              <motion.g
                initial={{ scale: 3, opacity: 0, rotate: -30 }}
                animate={{ scale: 0.85, opacity: 1, rotate: -15 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 15 }}
                style={{ transformOrigin: "50px 38px" }}
              >
                <rect x="12" y="25" width="76" height="26" rx="4" stroke="var(--clr-success)" strokeWidth="3" fill="rgba(255,255,255,0.9)" />
                <text x="50" y="43" fontSize="13" fontWeight="900" fill="var(--clr-success)" textAnchor="middle" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.5px' }}>APPROVED</text>
              </motion.g>
            )}
          </AnimatePresence>

          {/* Eyes Logic */}
          {isError ? (
            <g>
              <circle cx="35" cy="80" r="7" fill="var(--clr-text)" />
              <circle cx="65" cy="80" r="7" fill="var(--clr-text)" />
              <circle cx="35" cy="80" r="2" fill="white" />
              <circle cx="65" cy="80" r="2" fill="white" />
            </g>
          ) : shouldCloseEyes ? (
            <g stroke="var(--clr-text)" strokeWidth="2" strokeLinecap="round" fill="none">
              <path d="M30 80 Q35 76 40 80" />
              <path d="M32 78 L30 82" strokeWidth="1.5" />
              <path d="M35 77 L35 81" strokeWidth="1.5" />
              <path d="M38 78 L40 82" strokeWidth="1.5" />
              
              <path d="M60 80 Q65 76 70 80" />
              <path d="M62 78 L60 82" strokeWidth="1.5" />
              <path d="M65 77 L65 81" strokeWidth="1.5" />
              <path d="M68 78 L70 82" strokeWidth="1.5" />
            </g>
          ) : (
            <motion.g 
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }} 
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1], ease: "linear" }} 
              style={{ transformOrigin: "50px 80px" }}
            >
              <g style={{ 
                transform: isEmailFocused 
                  ? `translate(${Math.min(Math.max((emailLength * 0.5) - 4, -4), 6)}px, 0)` 
                  : 'translate(calc(var(--parallax-x, 0) * 0.2), calc(var(--parallax-y, 0) * 0.2))' 
              }}>
                <circle cx="35" cy="80" r="5" fill="var(--clr-text)" />
                <circle cx="65" cy="80" r="5" fill="var(--clr-text)" />
                <circle cx="33" cy="78" r="2" fill="white" />
                <circle cx="63" cy="78" r="2" fill="white" />
              </g>
            </motion.g>
          )}
          
          {/* Mouth Logic */}
          {isError ? (
            <ellipse cx="50" cy="98" rx="5" ry="8" fill="var(--clr-text)" />
          ) : (
            <path d="M42 95C46 100 54 100 58 95" stroke="var(--clr-accent)" strokeWidth="5" strokeLinecap="round" />
          )}
          
          {/* Round Rosy Cheeks */}
          <circle cx="23" cy="86" r="4.5" fill="var(--clr-accent)" opacity="0.3" />
          <circle cx="77" cy="86" r="4.5" fill="var(--clr-accent)" opacity="0.3" />
        </svg>
      </motion.div>

      {/* Main Centered Card with Minimal Floating Animation */}
      <div className="floating-wrapper">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={
            isSuccess 
              ? { opacity: 1, y: [0, 20, -10, 0], scale: [1, 0.98, 1.02, 1] } 
              : isError 
                ? { opacity: 1, x: [-10, 10, -10, 10, -5, 5, 0], y: 0 } 
                : { opacity: 1, y: 0, x: 0, scale: 1 }
          }
          transition={{ duration: isError ? 0.4 : isSuccess ? 0.6 : 0.6, ease: "easeOut" }}
          className="auth-card-container"
          style={{ position: 'relative' }}
        >
          <motion.div layout className="auth-card" ref={cardRef}>
            

            
            <motion.div layout className="auth-header">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}
              >
                <div className="auth-icon-wrapper" style={{ margin: 0, width: '42px', height: '42px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '20px', fontWeight: '800', color: 'white' }}>E</span>
                </div>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: '800', color: 'var(--clr-text)', letterSpacing: '-0.5px' }}>EasyBill</span>
              </motion.div>
              <h2 className="auth-title">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="auth-subtitle">
                {isLogin ? 'Enter your details to access your dashboard' : 'Join us and start managing your bills easily'}
              </p>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.form 
                key={isLogin ? 'login' : 'signup'}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onSubmit={handleSubmit}
                className="auth-form"
              >
                
                {!isLogin && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflow: 'hidden' }}
                  >
                    <div className="auth-input-group">
                      <User />
                      <input 
                        type="text" 
                        placeholder="Full Name" 
                        className="auth-input"
                        required
                      />
                    </div>
                    <div className="auth-input-group">
                      <Phone />
                      <input 
                        type="tel" 
                        placeholder="Mobile Number" 
                        className="auth-input"
                        required
                      />
                    </div>
                  </motion.div>
                )}

                <motion.div layout className="auth-input-group">
                  <Mail />
                  <input 
                    type="text" 
                    placeholder={isLogin ? "Email or Mobile Number" : "Email Address"} 
                    className="auth-input"
                    required
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setEmailLength(e.target.value.length); }}
                    onFocus={() => setIsEmailFocused(true)}
                    onBlur={() => setIsEmailFocused(false)}
                  />
                </motion.div>

                <motion.div layout className="auth-input-group" style={{ position: 'relative', borderColor: isError ? 'var(--clr-danger)' : undefined }}>
                  <Lock color={isError ? 'var(--clr-danger)' : undefined} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Password" 
                    className="auth-input"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    className="auth-link" 
                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', padding: '4px' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </motion.div>
                
                {isError && (
                  <motion.span 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ color: 'var(--clr-danger)', fontSize: '12px', fontWeight: '500', marginTop: '-8px' }}
                  >
                    {errorMsg}
                  </motion.span>
                )}

                {isLogin && (
                  <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="auth-forgot">
                    <button type="button" className="auth-link">Forgot password?</button>
                  </motion.div>
                )}

                <motion.button
                  layout
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="auth-btn-primary"
                  type="submit"
                >
                  {isLogin ? 'Sign In' : 'Sign Up'}
                </motion.button>
              </motion.form>
            </AnimatePresence>

            <motion.div layout className="auth-divider">
              <div className="auth-divider-line" />
              <span className="auth-divider-text">or continue with</span>
              <div className="auth-divider-line" />
            </motion.div>

            <motion.button
              layout
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                 setIsError(true);
                 setErrorMsg('Google sign-in coming soon. Use email instead.');
                 setTimeout(() => setIsError(false), 2000);
              }}
              className="auth-btn-social"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </motion.button>

            <motion.p layout className="auth-footer">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="auth-link"
                style={{ fontWeight: 600, fontSize: '14px', marginLeft: '4px' }}
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </motion.p>

          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
