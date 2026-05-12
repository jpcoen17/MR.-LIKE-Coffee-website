import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const experiences = [
  {
    id: 'indoor',
    label: 'Indoor Vibes',
    title: 'Cozy & Fokus',
    desc: 'Ruang dalam dengan pencahayaan warm, sofa nyaman, dan free WiFi. Spot sempurna untuk nugas atau kerja dari café.',
    img: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=80',
    tag: 'FREE WIFI · COWORKING',
    align: 'left',
  },
  {
    id: 'outdoor',
    label: 'Outdoor Garden',
    title: 'Adem & Rindang',
    desc: 'Area outdoor yang teduh di tengah kota. Dikelilingi tanaman hijau dengan angin sepoi-sepoi — hidden gem yang instagramable.',
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80',
    tag: 'GARDEN · INSTAGRAMABLE',
    align: 'right',
  },
  {
    id: 'night',
    label: 'Night Ambience',
    title: 'Malam Yang Hangat',
    desc: 'Suasana malam dengan warm lighting, lampu-lampu cantik, dan aroma kopi yang menenangkan. Tempat nongkrong sampai tengah malam.',
    img: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200&q=80',
    tag: 'OPEN UNTIL 12AM · HANGOUT',
    align: 'left',
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4"
          >
            The MR. LIKE Experience
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-4xl md:text-6xl text-cream"
          >
            Satu Tempat,
            <br />
            <span className="italic text-gradient">Banyak Suasana</span>
          </motion.h2>
        </div>

        {/* Experience cards */}
        <div className="space-y-24">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const isRight = exp.align === 'right';

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isRight ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
    >
      {/* Image */}
      <motion.div
        className="w-full md:w-1/2 relative aspect-[4/3] overflow-hidden rounded-sm"
        initial={{ opacity: 0, x: isRight ? 60 : -60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image
          src={exp.img}
          alt={exp.label}
          fill
          className="object-cover hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
        {/* Tag */}
        <div className="absolute top-4 left-4 glass px-3 py-1.5 rounded-sm">
          <span className="text-gold/80 text-[10px] tracking-[0.4em] uppercase font-body">{exp.tag}</span>
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ opacity: 0, x: isRight ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
      >
        <p className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4">{exp.label}</p>
        <h3 className="font-display text-3xl md:text-5xl text-cream mb-6">{exp.title}</h3>
        <p className="font-body text-cream/50 text-lg leading-relaxed mb-8">{exp.desc}</p>
        
        {/* Decorative line */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-px bg-gold/40" />
          <span className="text-gold/40 text-xs tracking-widest font-body uppercase">MR. LIKE</span>
        </div>
      </motion.div>
    </div>
  );
}
