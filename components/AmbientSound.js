import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientSound() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // We use a free ambient café sound from a CDN
    // In production, you'd host this yourself
    audioRef.current = new Audio('/ambient.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <motion.button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 glass-dark rounded-full flex items-center justify-center border border-gold/20 hover:border-gold/40 transition-colors group"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2 }}
      title={playing ? 'Mute ambient sound' : 'Play ambient café sound'}
    >
      {/* Pulse ring when playing */}
      {playing && (
        <div className="absolute inset-0 rounded-full border border-gold/30 pulse-ring" />
      )}
      {playing ? (
        <Volume2 size={16} className="text-gold" />
      ) : (
        <VolumeX size={16} className="text-cream/40 group-hover:text-cream/70 transition-colors" />
      )}
    </motion.button>
  );
}
