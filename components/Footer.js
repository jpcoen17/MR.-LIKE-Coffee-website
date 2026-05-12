import { motion } from 'framer-motion';
import { Instagram, MapPin } from 'lucide-react';

const navLinks = ['Home', 'Menu', 'Experience', 'Gallery', 'Reviews', 'Location'];

export default function Footer() {
  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark border-t border-cream/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                <span className="text-gold text-xs font-bold">M</span>
              </div>
              <span className="font-display text-cream font-bold text-xl">
                MR.<span className="text-gold">LIKE</span>
              </span>
            </div>
            <p className="font-sub italic text-cream/40 text-sm leading-relaxed mb-4">
              Coffee & Space · Yogyakarta
            </p>
            <p className="font-body text-cream/30 text-xs leading-relaxed">
              Where Coffee Meets Comfort.<br />
              Urban garden café di tengah kota Jogja.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-cream/40 text-xs tracking-[0.4em] uppercase font-body mb-6">Navigasi</div>
            <div className="flex flex-col gap-3">
              {navLinks.map(link => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-cream/50 hover:text-gold text-sm font-body text-left transition-colors duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-cream/40 text-xs tracking-[0.4em] uppercase font-body mb-6">Kontak</div>
            <div className="flex flex-col gap-4">
              <a
                href="https://www.instagram.com/mrlike.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors"
              >
                <Instagram size={16} />
                <span className="font-body text-sm">@mrlike.id</span>
              </a>
              <div className="flex items-start gap-3 text-cream/40">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="font-body text-xs leading-relaxed">
                  Jl. Gambir, Kocoran, Caturtunggal,<br />
                  Kec. Depok, Sleman, DIY
                </span>
              </div>
              <div className="text-cream/30 text-xs font-body">
                Buka: Senin–Minggu, 08.00–24.00
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-cream/20 text-xs tracking-widest">
            © 2024 MR. LIKE Coffee & Space · Yogyakarta
          </p>
          <div className="flex items-center gap-2">
            <span className="w-4 h-px bg-gold/30" />
            <span className="font-sub italic text-cream/20 text-xs">Brewing happiness since 2020</span>
            <span className="w-4 h-px bg-gold/30" />
          </div>
        </div>
      </div>
    </footer>
  );
}
