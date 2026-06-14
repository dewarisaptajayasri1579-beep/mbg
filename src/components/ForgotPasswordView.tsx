import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, RefreshCw, Send } from 'lucide-react';

interface ForgotPasswordViewProps {
  onBack: () => void;
}

export default function ForgotPasswordView({ onBack }: ForgotPasswordViewProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !phone) return;
    setIsSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen w-full flex flex-col justify-between bg-white overflow-y-auto"
      id="forgot-password-container"
    >
      {/* Top Brand Banner */}
      <div className="w-full bg-linear-to-r from-sky-500 to-cyan-600 px-4 py-6 text-white flex flex-col gap-4 relative shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            id="forgot-btn-back"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="text-right">
            <h4 className="text-[10px] font-bold text-sky-100 leading-none">KANTIN SEKOLAH</h4>
            <span className="text-[8px] font-extrabold text-amber-200 tracking-wider">KAIZEN FOUNDATION</span>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-black tracking-tight font-display text-white uppercase">
            RESET KATA SANDI
          </h1>
          <p className="text-xs text-sky-100/80">Masukkan informasi akun terdaftar dengan benar</p>
        </div>
      </div>

      {/* Center Body Form */}
      <div className="flex-1 px-6 py-8 flex flex-col justify-center max-w-md mx-auto w-full">
        {!isSubmitted ? (
          <form onSubmit={handleReset} className="space-y-5" id="forgot-form">
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Kami akan mengirimkan instruksi pemulihan kata sandi berupa kode verifikasi OTP lewat Email dan WhatsApp Anda.
            </p>

            {/* Email form */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                Alamat Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan alamat email anda"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-hidden rounded-xl text-sm transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Phone Form */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                Nomor Ponsel <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Masukkan nomor ponsel terdaftar"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-hidden rounded-xl text-sm transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Submit btn */}
            <button
              type="submit"
              className="w-full py-4 px-6 bg-amber-500 hover:bg-amber-600 text-sky-950 font-bold text-xs uppercase tracking-widest rounded-xl transition border-b-2 border-amber-600 flex items-center justify-center gap-1.5"
              id="forgot-submit-btn"
            >
              <Send className="w-4 h-4" />
              <span>RESET KATA SANDI</span>
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-4 py-4"
          >
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto border-2 border-green-200">
              <RefreshCw className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 font-display">Tautan Reset Dikirim!</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Kami telah mengirimkan instruksi pemulihan ke <span className="font-semibold text-slate-800">{email}</span> dan WhatsApp nomor <span className="font-semibold text-slate-800">{phone}</span>. Silakan periksa pesan masuk Anda.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold text-xs rounded-xl transition-all"
            >
              Kembali ke Login
            </button>
          </motion.div>
        )}

        {/* Children illustration seated at a dining table with tray representing Page 5 base graphic */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col items-center justify-center" id="forgot-illustration">
          <div className="bg-emerald-50 rounded-3xl p-4 flex flex-col items-center">
            {/* Minimalist beautiful illustration block representing Page 5 */}
            <div className="flex items-center gap-4 text-4xl select-none">
              <span>👦🏽🥣</span>
              <span className="text-base text-green-600 font-bold">VS</span>
              <span>👧🏻🍱</span>
            </div>
            <div className="bg-amber-500 text-white font-bold text-[9px] uppercase px-2.5 py-0.5 rounded-full mt-2.5 tracking-wider shadow-xs">
              Makan Bersama Teman
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 text-center">
            "Berbagi kebahagiaan gizi, menyiapkan fisik prima belajar."
          </p>
        </div>
      </div>

      {/* Small footer brand */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-[10px] text-slate-400 font-semibold select-none">
        KANTIN SEKOLAH KAIZEN INDONESIA FOUNDATION
      </div>
    </motion.div>
  );
}
