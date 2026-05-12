import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=800&q=80', alt: 'Coffee closeup', caption: 'Latte Art' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80', alt: 'Café interior', caption: 'Cozy Inside' },
  { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80', alt: 'Coffee table', caption: 'Morning Ritual' },
  { src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80', alt: 'Night café', caption: 'Night Vibes' },
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80', alt: 'Outdoor area', caption: 'Garden Area' },
  { src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80', alt: 'Warm lamp', caption: 'Warm Lights' },
  { src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80', alt: 'Sofa seats', caption: 'Relaxing Spot' },
  { src: 'https://images.unsplash.com/photo-1448043552756-e747b7a2b2b8?w=800&q=80', alt: 'Latte art', caption: 'Crafted With Love' },
  { src: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=800&q=80', alt: 'Espresso', caption: 'Black Eye Coffee' },
];

export default function GallerySection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4"
          >
            Gallery
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-4xl md:text-6xl text-cream"
          >
            Setiap Sudut
            <br />
            <span className="italic text-gradient">Bercerita</span>
          </motion.h2>
        </div>

        {/* Masonry grid */}
        <div className="masonry">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="masonry-item relative cursor-none overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onClick={() => setSelected(img)}
            >
              <div className="relative overflow-hidden rounded-sm">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={i % 3 === 0 ? 600 : 400}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-all duration-300 flex items-end">
                  <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-cream text-sm font-body tracking-widest">{img.caption}</span>
                  </div>
                </div>
                {/* Subtle float animation */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(201,151,74,0.1), transparent)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-[85vh] mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={1200}
                height={800}
                className="object-contain max-h-[80vh] rounded-sm"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 glass-dark rounded-b-sm">
                <p className="text-cream/80 font-body text-sm tracking-widest">{selected.caption}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-gold rounded-full flex items-center justify-center hover:bg-amber-300 transition-colors"
              >
                <X size={16} className="text-brown-800" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
