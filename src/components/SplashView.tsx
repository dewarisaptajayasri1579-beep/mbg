import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface SplashViewProps {
  onNext: () => void;
}

export default function SplashView({ onNext }: SplashViewProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative h-full w-full flex flex-col justify-between py-6 px-5 bg-gradient-to-b from-sky-500 via-sky-600 to-cyan-700 text-white overflow-hidden select-none"
      id="splash-container"
    >
      {/* Decorative background shapes */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-3 gap-8 p-12">
        <div className="w-16 h-16 rounded-full border-4 border-white transform rotate-45" />
        <div className="w-24 h-12 rounded-lg border-4 border-white transform -rotate-12" />
        <div className="w-12 h-24 border-4 border-white rounded-3xl" />
        <div className="w-20 h-20 border-4 border-white rounded-xl transform translate-x-12" />
        <div className="w-16 h-16 border-4 border-white rounded-full transform -translate-y-8" />
        <div className="w-28 h-28 border-4 border-white rounded-full" />
      </div>

      {/* Header — Top seal */}
      <div className="flex items-center gap-3 self-start z-10 shrink-0" id="splash-top-header">
        <div className="w-12 h-12 rounded-full bg-white border-2 border-white flex items-center justify-center shadow-lg overflow-hidden">
          <img src="/logo_bgn.png" alt="Logo Badan Gizi Nasional" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col select-none text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-200">REPUBLIK INDONESIA</span>
          <span className="text-sm font-extrabold leading-tight tracking-tight uppercase">BADAN GIZI NASIONAL</span>
        </div>
      </div>

      {/* Center Logo Block */}
      <div className="flex flex-col items-center justify-center text-center z-10 gap-4 shrink-0" id="splash-center-logo">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="w-32 h-32 rounded-full bg-white p-2 shadow-2xl flex items-center justify-center border-4 border-sky-300"
        >
          <div className="w-full h-full rounded-full border-2 border-green-600 border-dashed flex flex-col items-center justify-center p-2">
            <svg className="w-16 h-16 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22V12" />
              <path d="M12 12c-1.5-2-3-2-5-1" />
              <path d="M12 14c1.5-1.5 3-1 5-2" />
              <path d="M12 10c1-2 2-3 4-3" />
              <path d="M12 10c-1-2-2-3-4-3" />
              <path d="m11 6 1-4 1 4" />
              <circle cx="12" cy="12" r="9" className="opacity-15 stroke-green-600 fill-green-50" />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="space-y-1 select-none"
        >
          <h1 className="text-xl font-black tracking-widest text-white uppercase drop-shadow-md">
            KAIZEN HIJAU
          </h1>
          <h2 className="text-xl font-black tracking-widest text-green-200 uppercase drop-shadow-md">
            INDONESIA
          </h2>
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/20">
            FOUNDATION
          </span>
        </motion.div>
      </div>

      {/* Footer — Kantin info + loading bar */}
      <div className="flex flex-col items-center justify-center gap-3 z-10 w-full shrink-0" id="splash-footer">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-sky-100 opacity-90">Kantin Sekolah</p>
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 drop-shadow">
            KAIZEN INDONESIA FOUNDATION
          </h3>
        </div>

        {/* Loading Bar & Skip Button */}
        <div className="flex flex-col items-center justify-center gap-2 w-full max-w-xs">
          <div className="h-1.5 w-full bg-white/25 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: '-100%' }}
              animate={{ left: '100%' }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="absolute top-0 bottom-0 w-1/3 bg-amber-400 rounded-full"
            />
          </div>

          <button
            onClick={onNext}
            className="flex items-center gap-2 group text-xs text-amber-200 hover:text-white transition py-1 px-3 rounded-full hover:bg-white/10"
            id="splash-skip-btn"
          >
            <span>Bypass Menuju Portal</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <p className="text-[9px] text-sky-200/70 select-none">Makan Bergizi Gratis • v1.2 PWA Edition</p>
      </div>
    </motion.div>
  );
}
