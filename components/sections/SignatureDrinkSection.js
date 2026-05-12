import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function SignatureDrinkSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #1A0F05 0%, #271608 50%, #1A0F05 100%)' }}>
      {/* Background glow */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: hovered
            ? 'radial-gradient(ellipse at 50% 50%, rgba(201,151,74,0.12) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(201,151,74,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Left: Text */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <p className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4">Signature Drink</p>
            <h2 className="font-display text-4xl md:text-6xl text-cream mb-6">
              Es Kopi Susu
              <br />
              <span className="italic text-gradient">MR. LIKE</span>
            </h2>
            <p className="font-sub text-xl text-cream/60 italic mb-6">
              "Satu tegukan yang bikin kamu balik lagi"
            </p>
            <p className="font-body text-cream/50 leading-relaxed mb-8">
              Perpaduan sempurna antara espresso double shot, susu segar pilihan, dan sedikit gula aren. 
              Resep rahasia yang sudah jadi favorit ribuan pelanggan sejak 2020.
            </p>
            
            {/* Details */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { label: 'Roast', val: 'Medium' },
                { label: 'Base', val: 'Susu Segar' },
                { label: 'Price', val: 'Rp 18K' },
              ].map(d => (
                <div key={d.label} className="glass p-4 rounded-sm text-center">
                  <div className="font-display text-lg text-gold">{d.val}</div>
                  <div className="text-cream/40 text-xs tracking-widest uppercase font-body mt-1">{d.label}</div>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 bg-gold text-brown-800 font-body text-sm tracking-[0.2em] uppercase hover:bg-amber-300 transition-all duration-300">
              Pesan Sekarang
            </button>
          </motion.div>

          {/* Right: Interactive cup */}
          <motion.div
            className="md:w-1/2 flex justify-center relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="relative cursor-none"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              {/* Steam */}
              {hovered && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-16 flex gap-3">
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className={`w-2 rounded-full bg-cream/20 steam-${i + 1}`}
                      style={{ height: '40px' }}
                    />
                  ))}
                </div>
              )}

              {/* Cup image */}
              <motion.div
                className="relative w-72 h-72 md:w-96 md:h-96 floating"
                animate={{
                  rotate: hovered ? [-2, 2, -2] : 0,
                  scale: hovered ? 1.05 : 1,
                }}
                transition={{ duration: hovered ? 0.8 : 0.4, repeat: hovered ? Infinity : 0 }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"
                  alt="Es Kopi Susu MR. LIKE"
                  fill
                  className="object-cover rounded-full"
                />
                {/* Liquid reflection */}
                {hovered && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(135deg, rgba(201,151,74,0.2) 0%, transparent 60%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
                {/* Ring glow */}
                <div className={`absolute inset-0 rounded-full border-2 border-gold/30 transition-all duration-500 ${hovered ? 'shadow-[0_0_60px_rgba(201,151,74,0.4)]' : ''}`} />
              </motion.div>

              {/* Orbiting elements */}
              {hovered && (
                <>
                  {['☕', '🍃', '✨'].map((emoji, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-xl"
                      style={{ top: '50%', left: '50%' }}
                      animate={{
                        x: Math.cos((i * 120 * Math.PI) / 180 + Date.now() / 1000) * 160,
                        y: Math.sin((i * 120 * Math.PI) / 180 + Date.now() / 1000) * 160,
                      }}
                      transition={{ duration: 0.1, repeat: Infinity }}
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
