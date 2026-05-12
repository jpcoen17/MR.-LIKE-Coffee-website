import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const categories = ['All', 'Coffee', 'Non Coffee', 'Food', 'Snack'];

const menuItems = [
  { id: 1, name: 'Es Kopi Susu', cat: 'Coffee', price: 'Rp 18.000', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80', desc: 'Kopi susu segar dengan es batu, creamy dan tidak terlalu manis', badge: 'Best Seller' },
  { id: 2, name: 'Kopi Aren', cat: 'Coffee', price: 'Rp 20.000', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', desc: 'Espresso dengan gula aren asli, rasa karamel alami yang khas', badge: 'Favorit' },
  { id: 3, name: 'Matcha Latte', cat: 'Non Coffee', price: 'Rp 22.000', img: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600&q=80', desc: 'Matcha premium Jepang dengan susu segar, earthy dan creamy', badge: null },
  { id: 4, name: 'Nasi Goreng Seafood', cat: 'Food', price: 'Rp 28.000', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80', desc: 'Nasi goreng dengan udang, cumi, dan bumbu spesial', badge: 'Popular' },
  { id: 5, name: 'Nasi Goreng Teri Medan', cat: 'Food', price: 'Rp 25.000', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80', desc: 'Perpaduan teri medan dengan sambal yang pedas gurih', badge: null },
  { id: 6, name: 'Rice Bowl Sambal Matah', cat: 'Food', price: 'Rp 27.000', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80', desc: 'Ayam crispy dengan sambal matah segar ala Bali', badge: 'New' },
  { id: 7, name: 'Roti Bakar Coklat Keju', cat: 'Snack', price: 'Rp 18.000', img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&q=80', desc: 'Roti bakar tebal dengan leleh coklat dan keju parut', badge: null },
  { id: 8, name: 'Tempe Mendoan', cat: 'Snack', price: 'Rp 12.000', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', desc: 'Mendoan khas Banyumas, crispy di luar dan lembut di dalam', badge: null },
  { id: 9, name: 'Lemon Tea', cat: 'Non Coffee', price: 'Rp 14.000', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80', desc: 'Teh segar dengan perasan lemon asli, segar dan menyegarkan', badge: null },
  { id: 10, name: 'Cireng', cat: 'Snack', price: 'Rp 10.000', img: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80', desc: 'Cireng isi dengan bumbu rujak pedas asam manis', badge: null },
];

function MenuCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative glass rounded-sm overflow-hidden group cursor-none"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      style={{
        transform: hovered ? `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` : 'perspective(800px) rotateX(0) rotateY(0)',
        transition: hovered ? 'none' : 'transform 0.4s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.img}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
        
        {/* Badge */}
        {item.badge && (
          <div className="absolute top-3 right-3 bg-gold px-2 py-1 rounded-sm">
            <span className="text-brown-800 text-[9px] font-body font-semibold tracking-widest uppercase">{item.badge}</span>
          </div>
        )}

        {/* Glow on hover */}
        {hovered && (
          <div className="absolute inset-0 bg-gold/5 transition-opacity duration-300" />
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display text-lg text-cream font-medium leading-tight">{item.name}</h3>
          <motion.span
            className="font-body text-gold text-sm font-semibold whitespace-nowrap ml-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {item.price}
          </motion.span>
        </div>
        <p className="font-body text-cream/40 text-xs leading-relaxed">{item.desc}</p>
        
        {/* Category tag */}
        <div className="mt-3 flex items-center gap-2">
          <span className="w-4 h-px bg-gold/40" />
          <span className="text-gold/50 text-[9px] tracking-[0.4em] uppercase font-body">{item.cat}</span>
        </div>
      </div>

      {/* Bottom glow */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`} />
    </motion.div>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.cat === activeCategory);

  return (
    <section id="menu" className="py-24" style={{ background: 'linear-gradient(180deg, #100903 0%, #1A0F05 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4"
          >
            Our Menu
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-4xl md:text-6xl text-cream"
          >
            Pilihan Terbaik
            <br />
            <span className="italic text-gradient">Untuk Kamu</span>
          </motion.h2>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-xs tracking-[0.3em] uppercase font-body border transition-all duration-300 rounded-sm ${
                activeCategory === cat
                  ? 'bg-gold text-brown-800 border-gold'
                  : 'border-cream/20 text-cream/50 hover:border-gold/40 hover:text-gold/70'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          layout
        >
          {filtered.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          className="text-center text-cream/30 text-xs mt-10 font-body tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Menu lengkap tersedia di tempat · Harga sewaktu-waktu dapat berubah
        </motion.p>
      </div>
    </section>
  );
}
