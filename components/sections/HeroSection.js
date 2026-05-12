import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const HERO_IMG = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
};

// Floating particles
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-gold/20"
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animation: `particle-float ${Math.random() * 15 + 10}s linear ${Math.random() * 10}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToLocation = () => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <Image
          src={HERO_IMG}
          alt="MR. LIKE Coffee"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-dark/40" />
        {/* Warm golden vignette */}
        <div className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 60% 50%, rgba(201,151,74,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <div className="w-12 h-px bg-gold/60" />
            <span className="text-gold/80 text-xs tracking-[0.5em] uppercase font-body">
              Yogyakarta · Since 2020
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.05] mb-6"
          >
            Where Coffee
            <br />
            <span className="italic text-gradient">Meets Comfort</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="font-sub text-xl md:text-2xl text-cream/60 italic mb-4"
          >
            MR. LIKE Coffee & Space
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="font-body text-cream/50 text-base max-w-md mb-10 leading-relaxed"
          >
            Urban garden café di tengah kota Jogja. Tempat nongkrong cozy, kopi susu premium, 
            dan suasana yang bikin betah — dari pagi sampai tengah malam.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button
              onClick={scrollToMenu}
              className="group px-8 py-4 bg-gold text-brown-800 font-body font-medium text-sm tracking-[0.2em] uppercase hover:bg-amber-300 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 skew-x-12" />
            </button>
            <button
              onClick={scrollToLocation}
              className="px-8 py-4 border border-cream/30 text-cream font-body text-sm tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              Visit Us
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="flex gap-10 mt-14 pt-10 border-t border-cream/10"
          >
            {[
              { num: '4.8★', label: 'Google Rating' },
              { num: '500+', label: 'Daily Visitors' },
              { num: '16 jam', label: 'Buka Setiap Hari' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl text-gold font-semibold">{stat.num}</div>
                <div className="font-body text-cream/40 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-cream/30 text-xs tracking-[0.4em] uppercase font-body">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
}
