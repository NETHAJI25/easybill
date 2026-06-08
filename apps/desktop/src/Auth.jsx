import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Phone, LogIn, UserPlus } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  // Handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="auth-layout">
      {/* Background with geometric shapes and animated color */}
      <div className="auth-bg-layer">
        <div className="auth-geometric-shape shape-1" />
        <div className="auth-geometric-shape shape-2" />
        <div className="auth-geometric-shape shape-3" />
      </div>

      {/* Main Centered Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="auth-card-container"
      >
        <motion.div layout className="auth-card">
          
          <motion.div layout className="auth-header">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="auth-icon-wrapper"
            >
              {isLogin ? <LogIn /> : <UserPlus />}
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
                />
              </motion.div>

              <motion.div layout className="auth-input-group">
                <Lock />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="auth-input"
                  required
                />
              </motion.div>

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
            onClick={() => onLogin()}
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
  );
}
