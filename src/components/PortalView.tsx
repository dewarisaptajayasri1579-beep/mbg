import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PortalViewProps {
  onLogin: () => void;
  onRegister: () => void;
}

export default function PortalView({ onLogin, onRegister }: PortalViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="h-full w-full flex flex-col bg-white overflow-hidden"
      id="portal-container"
    >
      {/* Top Brand Banner */}
      <div className="w-full bg-gradient-to-r from-sky-50 to-cyan-50 border-b border-sky-100 px-4 py-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22V12" />
              <path d="M12 12c-1.5-2-3-2-5-1" />
              <path d="M12 14c1.5-1.5 3-1 5-2" />
              <circle cx="12" cy="12" r="9" className="opacity-10 stroke-green-600" />
            </svg>
          </div>
          <div>
            <h4 className="text-[10px] font-extrabold text-sky-900 leading-none">KANTIN SEKOLAH</h4>
            <span className="text-[8px] font-semibold text-green-700 uppercase tracking-tight">Kaizen Indonesia</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-500/10 px-2 py-1 rounded-full border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
          <span className="text-[8px] font-bold text-amber-800 uppercase tracking-widest">BGN RI</span>
        </div>
      </div>

      {/* Hero Body Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-3 relative min-h-0">
        {/* Background contour overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden flex flex-col justify-around items-center p-8">
          <div className="text-7xl">🥦</div>
          <div className="text-7xl">🍎</div>
          <div className="text-7xl text-right w-full">🥛</div>
          <div className="text-7xl text-left w-full">🥕</div>
        </div>

        {/* Children illustration */}
        <div className="relative mb-4 select-none" id="portal-illustration">
          <div className="flex justify-center items-center gap-1">
            <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-white shadow-md flex items-center justify-center text-2xl">👦🏻</div>
            <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-white shadow-lg -mt-3 flex items-center justify-center text-3xl relative">
              👧🏻
              <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5 text-[7px] font-bold">✓</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-sky-100 border-2 border-white shadow-md flex items-center justify-center text-2xl">🧑🏻‍🎓</div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-amber-500 text-white text-[8px] font-bold uppercase rounded-md tracking-wider shadow whitespace-nowrap">
            SEHAT &amp; CERDAS
          </div>
        </div>

        {/* Welcoming Text */}
        <div className="text-center space-y-1.5 max-w-sm z-10 mt-2">
          <p className="text-[10px] font-bold text-sky-600 uppercase tracking-widest">Selamat Datang di Aplikasi</p>

          <h1 className="text-3xl font-black text-sky-950 leading-tight tracking-tight uppercase">
            Makan Bergizi
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 font-extrabold">
              GRATIS
            </span>
          </h1>

          {/* Kaizen Hijau Foundation logo card */}
          <div className="flex flex-col items-center pt-2">
            <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl shadow-xs inline-block">
              <img src="/logokaizen.png" alt="Kaizen Hijau Indonesia Foundation" className="h-12 object-contain" />
            </div>
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-2">
              KANTIN SEKOLAH KAIZEN INDONESIA FOUNDATION
            </p>
          </div>
        </div>
      </div>

      {/* Buttons Area */}
      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 space-y-2.5 rounded-t-3xl shrink-0" id="portal-action-menu">
        <div className="max-w-md mx-auto space-y-2">
          {/* Main button - login */}
          <button
            onClick={onLogin}
            className="w-full py-3.5 px-6 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition text-sky-950 font-bold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 border-b-4 border-amber-600"
            id="portal-btn-login"
          >
            <span>MASUK KE AKUN</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-3 py-0.5">
            <span className="h-[1px] flex-1 bg-slate-200" />
            <span className="text-[10px] font-semibold text-slate-400">atau belum punya Akun?</span>
            <span className="h-[1px] flex-1 bg-slate-200" />
          </div>

          {/* Secondary button - register */}
          <button
            onClick={onRegister}
            className="w-full py-3.5 px-6 bg-sky-100 hover:bg-sky-200 active:scale-[0.98] transition text-sky-950 font-bold text-sm rounded-2xl flex items-center justify-center gap-2 border border-sky-200/50"
            id="portal-btn-register"
          >
            <span>DAFTAR AKUN BARU</span>
          </button>

          <p className="text-[9px] text-center text-slate-400 font-medium">
            Dikembangkan bersama Badan Gizi Nasional untuk generasi emas Indonesia 2045.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
