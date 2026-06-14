import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Lock, LogIn, Sparkles } from 'lucide-react';
import { DEFAULT_RECIPIENT_USER, DEFAULT_SUPERVISOR_USER } from '../data';
import { UserAccount } from '../types';

interface LoginViewProps {
  onBack: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  onGoToRegister: () => void;
  onGoToForgotPassword: () => void;
}

export default function LoginView({
  onBack,
  onLoginSuccess,
  onGoToRegister,
  onGoToForgotPassword,
}: LoginViewProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setErrorMessage('Username/NISN/NIK dan Kata Sandi wajib diisi!');
      return;
    }

    if (
      identifier === DEFAULT_RECIPIENT_USER.username ||
      identifier === DEFAULT_RECIPIENT_USER.nisnNik
    ) {
      onLoginSuccess(DEFAULT_RECIPIENT_USER);
    } else if (
      identifier === DEFAULT_SUPERVISOR_USER.username ||
      identifier === DEFAULT_SUPERVISOR_USER.nisnNik
    ) {
      onLoginSuccess(DEFAULT_SUPERVISOR_USER);
    } else {
      onLoginSuccess({
        firstName: identifier.split('@')[0] || identifier,
        lastName: 'User',
        nisnNik: '12345678',
        birthPlace: 'Bogor',
        birthDate: { day: '01', month: 'Januari', year: '2015' },
        address: 'Bogor, Jawa Barat',
        role: 'recipient',
        recipientType: 'pelajar',
        schoolName: 'SMP Negeri 1 Bogor',
        username: identifier,
        phone: '08123456789',
        email: 'user@example.com',
      });
    }
  };

  const handleDemoLogin = (role: 'recipient' | 'supervisor') => {
    if (role === 'recipient') {
      onLoginSuccess(DEFAULT_RECIPIENT_USER);
    } else {
      onLoginSuccess(DEFAULT_SUPERVISOR_USER);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full w-full flex flex-col bg-white overflow-hidden"
      id="login-container"
    >
      {/* Top Header Banner */}
      <div className="shrink-0 w-full bg-gradient-to-r from-sky-500 to-cyan-600 px-4 py-4 text-white flex flex-col gap-2 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            id="login-btn-back"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>
          <div className="text-right">
            <h4 className="text-[10px] font-bold text-sky-100 leading-none">KANTIN SEKOLAH</h4>
            <span className="text-[8px] font-extrabold text-amber-200 tracking-wider">KAIZEN FOUNDATION</span>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-semibold text-sky-100 uppercase tracking-widest leading-none">Selamat Datang di</h2>
          <h3 className="text-base font-extrabold tracking-tight text-amber-300 uppercase mt-0.5">
            APLIKASI MAKAN BERGIZI GRATIS
          </h3>
          <p className="text-[9px] text-sky-100/80">Kantin Kaizen Indonesia Foundation</p>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="px-5 py-4 flex flex-col max-w-md mx-auto w-full gap-4">

          {/* Demo Credentials Info Box */}
          <div className="p-3 bg-sky-50 border border-sky-200 rounded-2xl">
            <p className="text-[9px] font-black text-sky-700 uppercase tracking-widest mb-2 flex items-center gap-1">
              <span>🔐</span> INFO AKUN DEMO
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white rounded-xl p-2 border border-sky-100">
                <p className="text-[9px] font-black text-sky-800 mb-1">👦 SISWA (Penerima)</p>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] text-slate-400 w-12 shrink-0">User</span>
                    <code className="text-[9px] font-bold text-slate-700 bg-slate-50 px-1.5 rounded truncate">rizkyputra17</code>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] text-slate-400 w-12 shrink-0">Password</span>
                    <code className="text-[9px] font-bold text-slate-700 bg-slate-50 px-1.5 rounded">demo1234</code>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-green-100">
                <p className="text-[9px] font-black text-green-800 mb-1">👨 PENGAWAS</p>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] text-slate-400 w-12 shrink-0">User</span>
                    <code className="text-[9px] font-bold text-slate-700 bg-slate-50 px-1.5 rounded truncate">tiktok98_</code>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] text-slate-400 w-12 shrink-0">Password</span>
                    <code className="text-[9px] font-bold text-slate-700 bg-slate-50 px-1.5 rounded">demo1234</code>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-[8px] text-slate-400 mt-1.5 text-center">* Password apapun diterima untuk mode demo ini</p>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-slate-50 border-4 border-slate-100 flex items-center justify-center text-slate-400 shadow-inner relative">
              <User className="w-8 h-8" />
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-[10px] text-white">★</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5 font-medium">Log Masuk Pengguna</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3" id="login-form">
            {errorMessage && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl font-medium">
                {errorMessage}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                Username / NISN / NIK
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Masukkan NISN atau Username"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white outline-none rounded-xl text-sm transition-all text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={onGoToForgotPassword}
                  className="text-xs font-bold text-sky-600 hover:underline"
                >
                  Lupa kata sandi?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi akun"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white outline-none rounded-xl text-sm transition-all text-slate-800"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition text-sky-950 font-bold text-xs uppercase tracking-wider rounded-xl border-b-2 border-amber-600 flex items-center justify-center gap-2"
              id="login-submit-btn"
            >
              <span>MASUK PERANGKAT</span>
              <LogIn className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-2xl">
            <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
              UJI COBA DEMO CEPAT (Klik salah satu):
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleDemoLogin('recipient')}
                className="py-2 px-3 bg-white hover:bg-sky-50 transition border border-sky-100 rounded-xl text-left"
              >
                <p className="text-[10px] font-bold text-sky-800 leading-none">👦 M. Rizky Putra</p>
                <span className="text-[8px] text-slate-400 font-medium">Siswa (Penerima)</span>
              </button>
              <button
                onClick={() => handleDemoLogin('supervisor')}
                className="py-2 px-3 bg-white hover:bg-green-50 transition border border-green-100 rounded-xl text-left"
              >
                <p className="text-[10px] font-bold text-green-800 leading-none">👨 Bapak Tiktok</p>
                <span className="text-[8px] text-slate-400 font-medium">Pengawas Layanan</span>
              </button>
            </div>
          </div>

          {/* Google Login */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 w-full">
              <span className="h-[1px] flex-grow bg-slate-100" />
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-tight">Atau masuk dengan</span>
              <span className="h-[1px] flex-grow bg-slate-100" />
            </div>
            <button
              onClick={() => handleDemoLogin('recipient')}
              type="button"
              className="w-full py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition flex items-center justify-center gap-2 shadow-xs bg-white text-slate-700 text-xs font-bold"
            >
              <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.258-3.133C18.332 1.48 15.539 0 12.24 0 5.48 0 0 5.373 0 12s5.48 12 12.24 12c7.058 0 11.751-4.86 11.751-11.727 0-.78-.083-1.393-.183-1.988H12.24z" />
              </svg>
              <span>AKUN GOOGLE</span>
            </button>
          </div>

        </div>
      </div>

      {/* Sticky Footer */}
      <div className="shrink-0 px-4 py-3 bg-slate-50 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-500 font-semibold">
          Belum memiliki akun?{' '}
          <button
            onClick={onGoToRegister}
            className="text-sky-600 font-bold hover:underline"
            id="login-btn-to-register"
          >
            Buat akun baru
          </button>
        </p>
      </div>
    </motion.div>
  );
}
