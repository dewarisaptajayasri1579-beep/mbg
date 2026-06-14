import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, User, MapPin, Phone, Mail, BookOpen } from 'lucide-react';
import { UserAccount, UserRole } from '../types';

interface RegisterViewProps {
  onBack: () => void;
  onRegisterSuccess: (user: UserAccount) => void;
}

export default function RegisterView({ onBack, onRegisterSuccess }: RegisterViewProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nisnNik, setNisnNik] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [birthDate, setBirthDate] = useState({ day: '15', month: 'Juni', year: '2010' });
  const [address, setAddress] = useState('');
  const [role, setRole] = useState<UserRole>('recipient');
  const [recipientType, setRecipientType] = useState<'balita' | 'pelajar' | 'ibu_hamil' | 'ibu_menyusui'>('pelajar');
  const [schoolName, setSchoolName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // PROTOTYPE MODE: validasi dinonaktifkan, langsung lanjut ke dashboard
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserAccount = {
      firstName: firstName || 'Demo',
      lastName: lastName || 'User',
      nisnNik: nisnNik || '123456789',
      birthPlace: birthPlace || 'Bogor',
      birthDate,
      address: address || 'Bogor, Jawa Barat',
      role,
      recipientType: role === 'recipient' ? recipientType : undefined,
      schoolName: schoolName || 'SMP Demo Kaizen',
      username: username || 'demo_user',
      phone: phone || '08123456789',
      email: email || 'demo@kaizen.or.id',
    };
    onRegisterSuccess(newUser);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full w-full flex flex-col bg-slate-50 overflow-hidden"
      id="register-container"
    >
      {/* Sticky Header */}
      <div className="shrink-0 bg-white border-b border-slate-100 px-4 py-2.5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-sky-600 font-bold hover:underline mb-1"
          id="register-btn-back"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali</span>
        </button>
        <h4 className="text-[9px] font-bold text-sky-600 tracking-wider uppercase">KANTIN SEKOLAH</h4>
        <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight leading-tight">
          MAKAN BERGIZI GRATIS
        </h2>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-[9px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-sm uppercase tracking-wide">
            KAIZEN INDONESIA FOUNDATION
          </span>
          <span className="text-[10px] font-black text-amber-500 uppercase">AKUN BARU</span>
        </div>
      </div>

      {/* Scrollable Form Body */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="px-4 py-4">
          <p className="text-[10px] text-slate-400 mb-4">Isilah data di bawah ini secara lengkap dan benar!</p>

          <form onSubmit={handleRegisterSubmit} className="space-y-4" id="register-form">
            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-[10px] rounded-xl font-medium">
                {errorMsg}
              </div>
            )}

            {/* Nama Lengkap */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                Nama Lengkap <span className="text-red-500">*</span>
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Nama Depan"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-xs text-slate-800 outline-none"
                />
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Nama Belakang"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-xs text-slate-800 outline-none"
                />
              </div>
            </div>

            {/* NISN / NIK */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                NISN / NIK <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <User className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  required
                  value={nisnNik}
                  onChange={(e) => setNisnNik(e.target.value)}
                  placeholder="Masukkan NISN siswa atau NIK orangtua"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 outline-none"
                />
              </div>
            </div>

            {/* Tempat & Tanggal Lahir */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                Tempat &amp; Tanggal Lahir <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                <input
                  type="text"
                  required
                  placeholder="Kota/Kab"
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  className="col-span-2 px-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 outline-none"
                />
                <select
                  value={birthDate.day}
                  onChange={(e) => setBirthDate({ ...birthDate, day: e.target.value })}
                  className="px-1 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none"
                >
                  {Array.from({ length: 31 }, (_, i) => String(i + 1)).map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <select
                  value={birthDate.month}
                  onChange={(e) => setBirthDate({ ...birthDate, month: e.target.value })}
                  className="px-1 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none"
                >
                  {['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Alamat */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                Alamat Sesuai NIK / KK <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute top-2.5 left-3 text-slate-400">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nama jalan, RT/RW, kelurahan, kecamatan"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 resize-none outline-none"
                />
              </div>
            </div>

            {/* Jenis Pengguna */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                Jenis Pengguna <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {/* Recipient card */}
                <div
                  onClick={() => setRole('recipient')}
                  className={`cursor-pointer p-2.5 rounded-xl border-2 transition-all ${
                    role === 'recipient'
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <input type="radio" checked={role === 'recipient'} onChange={() => setRole('recipient')} className="w-3 h-3 text-sky-600" />
                    <span className="text-[10px] font-bold text-sky-950">Penerima MBG</span>
                  </div>
                  {role === 'recipient' && (
                    <div className="space-y-0.5 pl-4 border-l border-sky-200">
                      {[['balita','Balita'],['pelajar','Pelajar'],['ibu_hamil','Ibu Hamil'],['ibu_menyusui','Ibu Menyusui']].map(([val, label]) => (
                        <label key={val} className="flex items-center gap-1.5 cursor-pointer py-0.5">
                          <input
                            type="radio"
                            checked={recipientType === val}
                            onChange={() => setRecipientType(val as any)}
                            className="w-3 h-3 text-emerald-600"
                          />
                          <span className="text-[10px] text-slate-600">{label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Supervisor card */}
                <div
                  onClick={() => setRole('supervisor')}
                  className={`cursor-pointer p-2.5 rounded-xl border-2 transition-all ${
                    role === 'supervisor'
                      ? 'border-green-500 bg-green-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <input type="radio" checked={role === 'supervisor'} onChange={() => setRole('supervisor')} className="w-3 h-3 text-green-600" />
                    <span className="text-[10px] font-bold text-green-950">Pengawas MBG</span>
                  </div>
                  <p className="text-[9px] text-slate-500 pl-4">
                    Pihak sekolah/yayasan/ penanggungjawab gizi.
                  </p>
                </div>
              </div>
            </div>

            {/* Nama Sekolah */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                Nama Sekolah <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <BookOpen className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Contoh: SMP Kosgoro Kota Bogor"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 outline-none"
                />
              </div>
            </div>

            {/* Username & Password */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: tiktok98_"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 font-mono outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                  Kata Sandi <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 karakter"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 font-mono outline-none"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                  Ponsel <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Phone className="w-3 h-3" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full pl-8 pr-2 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Mail className="w-3 h-3" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full pl-8 pr-2 py-2 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-xs text-slate-800 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* T&C */}
            <div className="flex items-start gap-2 pt-1">
              <input
                id="agree-checkbox"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 shrink-0"
              />
              <label htmlFor="agree-checkbox" className="text-[10px] text-slate-500 leading-normal select-none">
                Dengan mendaftar, anda menyetujui{' '}
                <span className="font-bold text-sky-600 cursor-pointer">ketentuan layanan</span>,{' '}
                <span className="font-bold text-sky-600 cursor-pointer">kebijakan privasi</span>, dan{' '}
                <span className="font-bold text-sky-600 cursor-pointer">kebijakan cookie</span> kami.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 px-6 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition shadow-md shadow-emerald-500/20 border-b-2 border-emerald-600 flex items-center justify-center gap-1.5 mb-2"
              id="register-submit-btn"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>DAFTAR AKUN SEKARANG</span>
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
