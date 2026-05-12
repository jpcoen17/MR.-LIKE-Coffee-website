import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 700);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, #C9974A 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          
          <div className="text-center z-10">
            {/* Logo animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="mb-8"
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-8 h-px bg-gold opacity-60" />
                <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Est. 2020</span>
                <div className="w-8 h-px bg-gold opacity-60" />
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-cream font-bold tracking-tight">
                MR.<span className="text-gradient"> LIKE</span>
              </h1>
              <p className="font-sub italic text-cream/50 text-lg mt-2 tracking-widest">Coffee & Space</p>
            </motion.div>

            {/* Coffee bean SVG */}
            <motion.div
              className="floating mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="20" cy="20" rx="16" ry="12" fill="#C9974A" opacity="0.3" />
                <ellipse cx="20" cy="20" rx="12" ry="8" fill="#C9974A" opacity="0.5" />
                <path d="M20 12 C20 12 14 16 14 20 C14 24 20 28 20 28 C20 28 26 24 26 20 C26 16 20 12 20 12Z" fill="#C9974A" opacity="0.8" />
                <path d="M20 14 C20 14 20 20 20 26" stroke="#3D2510" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Progress */}
            <div className="w-48 mx-auto">
              <div className="h-px bg-brown-600 relative overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-gold to-amber-300"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-cream/30 text-xs mt-4 tracking-[0.3em] font-body">
                {Math.min(Math.round(progress), 100)}%
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
