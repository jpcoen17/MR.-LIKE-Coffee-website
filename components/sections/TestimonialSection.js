import { motion } from 'framer-motion';
import Image from 'next/image';

const reviews = [
  { name: 'Rizky M.', loc: 'Mahasiswa UGM', text: 'Tempat nongki asik sekitaran UGM & UNY. Adem banget, anginnya sejuk, dan kopinya enak. Paling sering ke sini kalau habis kuliah.', rating: 5, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { name: 'Sari A.', loc: 'Content Creator Jogja', text: 'Coffee shop konsep taman paling cozy di Jogja! Spot foto-nya estetik banget, cocok banget buat konten Instagram.', rating: 5, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { name: 'Dimas P.', loc: 'Freelancer', text: 'Menu kopi dan makanan lengkap. Es kopi susunya juara! Harganya terjangkau tapi kualitasnya premium. Recommended banget!', rating: 5, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80' },
  { name: 'Nadia K.', loc: 'Mahasiswi UNY', text: 'Vibesnya beda banget sama café lain. Indoor outdoor-nya cakep, tempatnya luas, dan free WiFi. Sering nugas di sini.', rating: 5, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { name: 'Bram H.', loc: 'Barista Enthusiast', text: 'Black Eye Coffee di sini luar biasa. Body tebal, aroma floral, dan rasanya intens tapi elegan. Top tier untuk kopi lovers.', rating: 5, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
  { name: 'Putri L.', loc: 'Remote Worker', text: 'Café favorit WFC di Jogja. Anginnya sepoi-sepoi, suasana rindang, dan internet-nya kencang. Gak mau pindah tempat lain!', rating: 5, img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80' },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-gold text-sm">★</span>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="glass rounded-sm p-6 min-w-[300px] max-w-[340px] mx-3 flex-shrink-0 hover:border-gold/20 transition-colors duration-300"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <StarRating count={review.rating} />
      <p className="font-sub text-lg italic text-cream/80 mt-4 mb-6 leading-relaxed">
        "{review.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold/20">
          <Image src={review.img} alt={review.name} fill className="object-cover" />
        </div>
        <div>
          <div className="font-body text-cream text-sm font-medium">{review.name}</div>
          <div className="font-body text-cream/40 text-xs tracking-widest">{review.loc}</div>
        </div>
        <div className="ml-auto">
          <span className="text-[10px] text-green-400/60 font-body tracking-widest">Google ✓</span>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialSection() {
  // Double the reviews for infinite scroll
  const doubled = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-24 overflow-hidden bg-dark">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4"
          >
            What They Say
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-4xl md:text-6xl text-cream"
          >
            Ribuan Pelanggan
            <br />
            <span className="italic text-gradient">Sudah Merasakan</span>
          </motion.h2>
          
          {/* Rating summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-6 mt-8"
          >
            <div className="text-center">
              <div className="font-display text-5xl text-gold font-bold">4.8</div>
              <StarRating count={5} />
              <div className="text-cream/40 text-xs mt-1 font-body tracking-widest">Google Maps</div>
            </div>
            <div className="w-px h-16 bg-cream/10" />
            <div className="text-center">
              <div className="font-display text-5xl text-gold font-bold">500+</div>
              <div className="text-cream/60 text-sm mt-1 font-body">Reviews</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #100903, transparent)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, #100903, transparent)' }} />

        <div className="flex overflow-hidden">
          <div className="marquee-track py-4">
            {doubled.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
