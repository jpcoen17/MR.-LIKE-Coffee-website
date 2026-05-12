import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Instagram, ExternalLink } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="location" className="py-24" style={{ background: 'linear-gradient(180deg, #100903 0%, #1A0F05 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4"
          >
            Find Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-4xl md:text-6xl text-cream"
          >
            Temukan Kami
            <br />
            <span className="italic text-gradient">Di Tengah Kota</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative overflow-hidden rounded-sm"
            style={{ minHeight: '400px' }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.6!2d110.3845753!3d-7.7666858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a597ef29bc1d9%3A0x53500bdbe549ef0f!2sMR.%20LIKE!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px', filter: 'invert(90%) hue-rotate(180deg) saturate(0.6)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Border overlay */}
            <div className="absolute inset-0 border border-gold/20 rounded-sm pointer-events-none" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col justify-center gap-6"
          >
            {/* Address */}
            <div className="glass rounded-sm p-6 flex gap-4">
              <MapPin className="text-gold mt-1 flex-shrink-0" size={20} />
              <div>
                <div className="font-body text-cream/40 text-xs tracking-widest uppercase mb-2">Alamat</div>
                <div className="font-body text-cream text-sm leading-relaxed">
                  Jl. Gambir, Kocoran, Caturtunggal,<br />
                  Kec. Depok, Kabupaten Sleman,<br />
                  Daerah Istimewa Yogyakarta
                </div>
                <div className="text-cream/40 text-xs mt-1">Dekat UGM & UNY · Klebengan area</div>
              </div>
            </div>

            {/* Hours */}
            <div className="glass rounded-sm p-6 flex gap-4">
              <Clock className="text-gold mt-1 flex-shrink-0" size={20} />
              <div>
                <div className="font-body text-cream/40 text-xs tracking-widest uppercase mb-2">Jam Buka</div>
                <div className="flex justify-between items-center">
                  <span className="font-body text-cream text-sm">Senin – Minggu</span>
                  <span className="font-display text-gold text-sm">08.00 – 24.00</span>
                </div>
                <div className="w-full h-px bg-cream/10 my-2" />
                <div className="flex gap-2 items-center">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-body">Buka Setiap Hari</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="glass rounded-sm p-6">
              <div className="font-body text-cream/40 text-xs tracking-widest uppercase mb-4">Ikuti Kami</div>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/mrlike.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors group"
                >
                  <Instagram size={18} />
                  <span className="font-body text-sm">@mrlike.id</span>
                  <ExternalLink size={12} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://maps.google.com/?q=MR.+LIKE+Yogyakarta"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-gold text-brown-800 font-body text-sm tracking-[0.2em] uppercase hover:bg-amber-300 transition-all duration-300 rounded-sm"
            >
              <MapPin size={16} />
              Buka di Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
