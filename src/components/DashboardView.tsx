import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  BookOpen,
  QrCode,
  FileText,
  User,
  Settings,
  Bell,
  ShoppingCart,
  Mail,
  Search,
  ChevronDown,
  ChevronRight,
  Info,
  CheckCircle2,
  Calendar,
  Layers,
  MapPin,
  TrendingUp,
  X,
  Star,
  Plus,
  HelpCircle,
  Camera,
  Image,
  Zap,
  DollarSign,
  Briefcase,
  ThumbsUp,
  ShieldAlert,
  LogOut,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';
import { MenuItem, OrderItem, OrderStatus, UserAccount, ArticleItem } from '../types';
import { WEEKLY_MENU, MOCK_ORDERS, NUTRITION_ARTICLES, DEFAULT_SUPERVISOR_USER, DEFAULT_RECIPIENT_USER } from '../data';

interface DashboardViewProps {
  currentUser: UserAccount;
  onLogout: () => void;
}

export default function DashboardView({ currentUser: initialUser, onLogout }: DashboardViewProps) {
  // We allow live state updates of the current user profile inside training session
  const [user, setUser] = useState<UserAccount>(initialUser);
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'scan' | 'orders' | 'profile'>('home');
  
  // App state for interactive elements
  const [orders, setOrders] = useState<OrderItem[]>(MOCK_ORDERS);
  const [helpOpen, setHelpOpen] = useState(false);
  const [helpQuery, setHelpQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [selectedMenuDay, setSelectedMenuDay] = useState<MenuItem | null>(null);
  
  // QR Scan simulation state
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [camerasAllowed, setCamerasAllowed] = useState(true);

  // Active status category in Orders Tab (to switch tabs just like Page 10)
  const [activeOrderStatus, setActiveOrderStatus] = useState<OrderStatus>('DI_KIRIM');

  // Input states for settings updating
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [emailInput, setEmailInput] = useState(user.email);
  const [phoneInput, setPhoneInput] = useState(user.phone);
  const [addressInput, setAddressInput] = useState(user.address);
  const [schoolInput, setSchoolInput] = useState(user.schoolName || '');
  const [showSettingsSuccess, setShowSettingsSuccess] = useState(false);

  // New review/rating creation state
  const [ratingOrderTarget, setRatingOrderTarget] = useState<OrderItem | null>(null);
  const [tempRatingStars, setTempRatingStars] = useState(5);
  const [tempRatingComment, setTempRatingComment] = useState('');

  // Supervisor specific interaction state
  const [showAbsorptionReport, setShowAbsorptionReport] = useState(false);
  const [showFinanceModal, setShowFinanceModal] = useState(false);
  const [showAreaModal, setShowAreaModal] = useState(false);
  const [newOrderQuantity, setNewOrderQuantity] = useState(120);

  // Notification lists state
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Sarapan Dikirim', body: 'Pesanan sarapan sehat dari PT. Tamsarnas sedang menuju sekolah.', read: false, time: '08:15' },
    { id: 2, title: 'Laporan Gizi Mingguan', body: 'Badan Gizi Nasional merilis laporan pemenuhan kalori siswa bulan ini.', read: true, time: '07:30' },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingNotifCount = notifications.filter(n => !n.read).length;

  const handleRoleToggle = () => {
    // Allows testing both recipient & supervisor interfaces directly
    if (user.role === 'recipient') {
      setUser(DEFAULT_SUPERVISOR_USER);
    } else {
      setUser(DEFAULT_RECIPIENT_USER);
    }
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      email: emailInput,
      phone: phoneInput,
      address: addressInput,
      schoolName: schoolInput,
    });
    setShowSettingsSuccess(true);
    setTimeout(() => {
      setShowSettingsSuccess(false);
      setSettingsOpen(false);
    }, 1500);
  };

  const handleAcceptOrder = (orderId: string) => {
    // Change order status to complete/rating evaluation phase
    setOrders(orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'PESANAN_SELESAI' };
      }
      return o;
    }));
    setActiveOrderStatus('PESANAN_SELESAI');

    // Automatically trigger review dialog
    const target = orders.find(o => o.id === orderId);
    if (target) {
      setRatingOrderTarget(target);
    }
  };

  const handleSubmitRating = () => {
    if (!ratingOrderTarget) return;

    setOrders(orders.map(o => {
      if (o.id === ratingOrderTarget.id) {
        return {
          ...o,
          hasRating: true,
          ratingValue: tempRatingStars,
          ratingComment: tempRatingComment || 'Makanan sehat berkualitas tinggi.'
        };
      }
      return o;
    }));

    setRatingOrderTarget(null);
    setTempRatingStars(5);
    setTempRatingComment('');
    alert('Terima kasih! Ulasan & Penilaian Gizi Anda telah diserahkan.');
  };

  const simulateQRScanSuccess = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult('52445893258400'); // ID of Senin breakfast
      setActiveTab('orders');
      setActiveOrderStatus('DI_KIRIM');
      alert('QR Validasi Kurir Berhasil Dipindai! Menampilkan detail pengantaran sisa...');
    }, 1200);
  };

  const currentActiveOrder = orders.find(o => o.status === activeOrderStatus);

  return (
    <div className="h-full w-full flex flex-col items-center" id="dashboard-wrapper">
      {/* simulated PWA screen bracket to offer beautiful desktop viewport, but fits full mobile seamlessly */}
      <div className="w-full h-full bg-white shadow-2xl relative flex flex-col overflow-hidden">
        
        {/* TOP BRAND HEADER (Sticky) */}
        <header className="sticky top-0 bg-gradient-to-r from-sky-500 to-cyan-600 text-white z-40 shadow-md">
          <div className="px-4 pt-4 pb-3 flex items-center justify-between">
            {/* Kaizen tree brand icon with BGN metadata */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center shadow-xs">
                <svg className="w-full h-full text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 22V12" />
                  <path d="M12 12c-1.5-2-3-2-5-1" />
                  <path d="M12 14c1.5-1.5 3-1 5-2" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </div>
              <div className="text-left select-none">
                <h1 className="text-[10px] font-black uppercase tracking-wider text-rose-100 leading-none">KANTIN SEKOLAH</h1>
                <span className="text-[8px] font-bold text-amber-200 uppercase tracking-widest block mt-0.5">KAIZEN FOUNDATION</span>
              </div>
            </div>

            {/* Quick Demo Toggle role to allow the evaluator to easily switch between page 6 and page 7! */}
            <button
              onClick={handleRoleToggle}
              className="px-2.5 py-1 bg-amber-400 text-sky-950 text-[8px] font-extrabold uppercase tracking-wide rounded-md hover:bg-amber-300 transition shadow-xs flex items-center gap-1"
              title="Ganti interface role untuk uji coba visual"
            >
              <Layers className="w-2.5 h-2.5" />
              <span>Ganti Peran ({user.role === 'recipient' ? 'Siswa' : 'Pengawas'})</span>
            </button>

            {/* Top right utility icons matching Page 6 & 7 (Mail, Cart, Notif) */}
            <div className="flex items-center gap-2.5">
              {/* Mail Button */}
              <button
                onClick={() => alert('Pesan Masuk: Belum ada surat masuk baru terkait program makan gratis Anda.')}
                className="hover:scale-105 transition-transform"
                id="header-btn-mail"
              >
                <Mail className="w-5 h-5 text-white" />
              </button>

              {/* Cart Button */}
              <button
                onClick={() => {
                  setActiveTab('menu');
                  alert('Melompat ke Tab Daftar Menu Rumah Makan Tamsarnas.');
                }}
                className="relative hover:scale-105 transition-transform"
                id="header-btn-cart"
              >
                <ShoppingCart className="w-5 h-5 text-white" />
                <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-sky-950 font-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  6
                </span>
              </button>

              {/* Notifications Button */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative hover:scale-105 transition-transform"
                id="header-btn-bell"
              >
                <Bell className="w-5 h-5 text-white" />
                {pendingNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-sky-500" />
                )}
              </button>
            </div>
          </div>

          {/* Collapsible search helpline searchbox represent 'Bantuan' from Page 6 & 7 */}
          <div className="px-4 pb-3">
            <div
              onClick={() => setHelpOpen(!helpOpen)}
              className="w-full bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-xl p-2.5 flex items-center justify-between text-xs cursor-pointer border border-white/15 transition-all select-none"
            >
              <div className="flex items-center gap-2 text-sky-100">
                <HelpCircle className="w-4 h-4 text-amber-300" />
                <span>Bantuan: Butuh panduan gizi atau laporkan kendala?</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-white transition-transform ${helpOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Helpline dynamic body search */}
            {helpOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-2 p-3 bg-white text-slate-800 rounded-xl space-y-2 text-xs shadow-inner"
              >
                <p className="font-bold text-sky-850">Kanal Layanan & Bantuan Kaizen</p>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Tanya perihal menu, alergi, kiriman..."
                    value={helpQuery}
                    onChange={(e) => setHelpQuery(e.target.value)}
                    className="w-full py-2 pl-3 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <Search className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Pertanyaan bantuan Anda: "' + helpQuery + '" dikirim ke tim gizi!');
                      setHelpQuery('');
                      setHelpOpen(false);
                    }}
                    className="px-3 py-1 bg-amber-500 text-sky-950 font-bold rounded-md"
                  >
                    Kirim
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* User Profile Info Section with Role Indicator */}
          <div className="bg-sky-500/30 backdrop-blur-xs px-4 py-3 flex items-center justify-between border-t border-sky-400/20 select-none">
            <div className="text-left">
              <span className="text-[10px] text-sky-100 block tracking-wider uppercase">Selamat Datang</span>
              <p className="text-sm font-extrabold text-white leading-tight font-display">
                Hallo, {user.firstName} {user.lastName}
              </p>
            </div>
            
            <div className="text-right">
              <span className="text-[11px] font-black text-amber-300 tracking-wide block uppercase font-display">
                {user.role === 'recipient' ? 'PENERIMA MBG' : 'PENGAWAS MBG'}
              </span>
              <span className="text-[8px] text-sky-100/90 tracking-tighter">
                {user.schoolName || 'SMP Kosgoro Kota Bogor'}
              </span>
            </div>
          </div>
        </header>

        {/* NOTIFICATION OVERLAY PANEL DISPLAY */}
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-44 left-4 right-4 bg-white rounded-2xl border border-slate-200 shadow-xl z-50 p-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">Pemberitahuan Layanan</span>
                <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2.5 py-3 max-h-60 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className={`p-2 rounded-xl text-xs ${n.read ? 'bg-slate-50' : 'bg-sky-50/70 border-l-2 border-sky-500'}`}>
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-slate-800">{n.title}</p>
                      <span className="text-[9px] text-slate-400 font-mono">{n.time}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">{n.body}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  markAllNotificationsAsRead();
                  setShowNotifications(false);
                }}
                className="w-full py-1.5 bg-slate-50 text-sky-600 hover:bg-sky-100 transition text-[10px] font-bold rounded-lg uppercase"
              >
                Tandai semua telah dibaca
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN BODY AREA & TAB RENDERING */}
        <main className="flex-1 min-h-0 overflow-y-auto p-4 bg-slate-50" id="main-content-scroll">
          
          {/* TAB 1: BERANDA (HOME) */}
          {activeTab === 'home' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
              id="tab-home-container"
            >
              {/* HOME PAGE TITLE SECTION - matching image 2 design */}
              <div className="bg-gradient-to-r from-sky-600 to-cyan-500 rounded-2xl p-4 text-center shadow-md select-none">
                <h2 className="text-sm font-black text-white uppercase tracking-[0.2em] font-display">
                  HOME PAGE | {user.role === 'recipient' ? 'PENERIMA MBG' : 'PENGAWAS MBG'}
                </h2>
              </div>

              {/* GRID MENU CARDS - 3 column layout matching image 2 */}
              <div className="grid grid-cols-3 select-none gap-3">
                
                {/* 1. Baca Artikel Terbaru Card */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedArticle(NUTRITION_ARTICLES[0])}
                  className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-sky-200 rounded-2xl flex items-center justify-center text-sky-600 shadow-sm">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                    BACA ARTIKEL TERBARU
                  </h3>
                </motion.div>

                {/* 2. Makanan Sehat dan Bergizi Card */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab('menu')}
                  className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                    MAKANAN SEHAT DAN BERGIZI
                  </h3>
                </motion.div>

                {/* 3. Gaya Hidup Sehat Card */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedArticle(NUTRITION_ARTICLES[2])}
                  className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center text-amber-500 shadow-sm">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                    GAYA HIDUP SEHAT
                  </h3>
                </motion.div>

                {/* SUPERVISOR ONLY EXTRA CARDS (Page 6 exclusive elements) */}
                {user.role === 'supervisor' && (
                  <>
                    {/* 4. Area Pelayanan Card */}
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setShowAreaModal(true)}
                      className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm">
                        <MapPin className="w-8 h-8" />
                      </div>
                      <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                        AREA PELAYANAN
                      </h3>
                    </motion.div>

                    {/* 5. Verifikasi Penyerapan Layanan Card */}
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setActiveTab('orders');
                        setActiveOrderStatus('DI_KIRIM');
                      }}
                      className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-rose-200 rounded-2xl flex items-center justify-center text-rose-500 shadow-sm">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                        VERIFIKASI PENYERAPAN LAYANAN
                      </h3>
                    </motion.div>

                    {/* 6. Laporan Keuangan Layanan Card */}
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setShowFinanceModal(true)}
                      className="bg-white p-3 pb-4 rounded-2xl shadow-md border border-slate-100 cursor-pointer hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-2.5 min-h-[140px]"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl flex items-center justify-center text-yellow-600 shadow-sm">
                        <TrendingUp className="w-8 h-8" />
                      </div>
                      <h3 className="text-[11px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                        LAPORAN KEUANGAN PELAYANAN
                      </h3>
                    </motion.div>
                  </>
                )}

              </div>

              {/* Nutrition Articles Quick Slideshow */}
              <div className="space-y-2 text-left">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display">Nutrisi dan Kesehatan Terpopuler</h4>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                  {NUTRITION_ARTICLES.map(article => (
                    <div
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className="min-w-[220px] max-w-[220px] bg-white rounded-xl border border-slate-100 p-2.5 shadow-xs cursor-pointer hover:shadow transition"
                    >
                      <img src={article.imageUrl} alt={article.title} className="w-full h-24 object-cover rounded-lg" />
                      <p className="text-[9px] text-sky-600 font-bold mt-1.5">{article.category} • {article.readTime}</p>
                      <h5 className="text-[11px] font-extrabold text-slate-800 mt-0.5 line-clamp-2 leading-tight">{article.title}</h5>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Cartoon Illustration Box representation representing Page 7 (children lining up) */}
              <div className="bg-gradient-to-r from-sky-50 to-emerald-50 rounded-2xl p-4 border border-slate-100 text-center select-none">
                <div className="text-4xl">👦🏻🎒👧🏼🚌🧑🏽‍🌾🍱🏫</div>
                <h4 className="text-xs font-extrabold text-slate-800 mt-2 font-display">Ayo Antre Dengan Tertib!</h4>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto leading-normal">
                  "Menjaga kesabaran, melatih kedisiplinan dan cinta sesama teman saat makan siang bergizi gratis."
                </p>
              </div>

            </motion.div>
          )}

          {/* TAB 2: MENU (Page 8) */}
          {activeTab === 'menu' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 text-left"
              id="tab-menu-container"
            >
              {/* Menu Header Banner */}
              <div className="text-center bg-gradient-to-r from-sky-600 to-cyan-500 p-5 rounded-2xl shadow-md select-none">
                <h2 className="text-2xl font-black text-white uppercase tracking-wider font-display leading-none" style={{ textShadow: '1px 2px 4px rgba(0,0,0,0.2)' }}>
                  MENU
                </h2>
                <p className="text-xs font-extrabold text-white/90 uppercase tracking-widest mt-1.5">
                  RUMAH MAKAN BERGIZI TAMSARNAS
                </p>
              </div>

              {/* Menu Grid 3x2 - Senin to Sabtu */}
              <div className="grid grid-cols-3 gap-3">
                {WEEKLY_MENU.map((menu) => (
                  <motion.div
                    key={menu.dayName}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedMenuDay(menu)}
                    className="bg-amber-50 rounded-2xl border border-amber-200/60 shadow-md cursor-pointer hover:shadow-lg transition-all relative overflow-hidden flex flex-col"
                  >
                    {/* Food Image */}
                    <div className="w-full h-24 bg-amber-100 overflow-hidden rounded-t-2xl">
                      <img
                        src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&auto=format&fit=crop&q=60`}
                        alt={menu.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Day Badge */}
                    <div className="flex justify-center -mt-3 relative z-10">
                      <span
                        className="px-4 py-1 text-white font-black text-[10px] rounded-lg tracking-wider uppercase shadow-md"
                        style={{ backgroundColor: menu.color }}
                      >
                        {menu.dayName}
                      </span>
                    </div>

                    {/* Menu Items List */}
                    <div className="px-2 pt-2 pb-8 flex-1">
                      <div className="space-y-0.5 text-center">
                        {menu.items.map((item, idx) => (
                          <p key={idx} className="text-[10px] font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Plus Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Menu hari ${menu.dayName} berhasil dimasukkan ke daftar gizi mingguan.`);
                      }}
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-slate-700 bg-white border-2 border-slate-300 shadow-sm hover:scale-110 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: QRIS / CAMERA SCAN (Page 9) */}
          {activeTab === 'scan' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 text-center p-4 bg-slate-900 rounded-3xl text-white min-h-[450px] flex flex-col justify-between"
              id="tab-scan-container"
            >
              {/* Scan controller top navbar */}
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <button onClick={() => setActiveTab('home')} className="p-1 rounded-full bg-white/10 hover:bg-white/20">
                  <X className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold tracking-widest font-mono text-cyan-400">VALIDASI PENERIMAAN MBG</span>
                <div className="flex gap-2">
                  <button onClick={() => setCamerasAllowed(!camerasAllowed)} className="p-1.5 rounded-full bg-white/10 hover:bg-white/20">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => alert('Lampu flash diaktifkan')} className="p-1.5 rounded-full bg-white/10 hover:bg-white/20">
                    <Zap className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* QR Bracket frame & scanner view (Page 9 layout representation) */}
              <div className="my-auto py-6">
                <div className="relative w-56 h-56 mx-auto border-2 border-cyan-400/50 rounded-3xl p-5 bg-black/60 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                  {/* Absolute corners */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400 rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-cyan-400 rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-cyan-400 rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-400 rounded-br-xl" />
                  
                  {isScanning ? (
                    <div className="space-y-2">
                      <RefreshCw className="w-10 h-10 text-cyan-400 animate-spin mx-auto" />
                      <p className="text-[10px] text-cyan-300 font-mono tracking-widest animate-pulse">MEMINDAI QR...</p>
                    </div>
                  ) : (
                    <div className="text-center space-y-3">
                      {/* High-fidelity rendered QRIS image replica */}
                      <div className="bg-white p-2.5 rounded-xl inline-block shadow-inner select-none">
                        <QrCode className="w-24 h-24 text-slate-800" />
                        <span className="text-[8px] font-black text-amber-500 tracking-wider block border-t border-slate-100 mt-1">
                          QRIS POWERED
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-300 font-medium">Dekatkan kamera ke QR Box pada mobil katering</p>
                    </div>
                  )}

                  {/* Red tracking laser animation effect */}
                  <div className="absolute left-2 right-2 h-0.5 bg-red-500 shadow-md shadow-red-500/50 animate-bounce top-1/2" />
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    onClick={simulateQRScanSuccess}
                    className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-600 active:scale-95 transition text-slate-900 font-bold text-xs rounded-xl shadow-md uppercase tracking-wider"
                  >
                    Simulasikan Pindaan QR Selesai
                  </button>
                  <p className="text-[9px] text-slate-400 text-center max-w-xs mx-auto">
                    Pindaan secara otomatis menavigasikan anda ke halaman pengiriman kurir dan menandai pesanan diterima di sekolah.
                  </p>
                </div>
              </div>

              {/* Bottom footer tag */}
              <div className="text-center">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">
                  Powered by QRIS & Kaizen Indonesia Foundation
                </span>
              </div>
            </motion.div>
          )}

          {/* TAB 4: ORDERS (Page 10) */}
          {activeTab === 'orders' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 text-left"
              id="tab-orders-container"
            >
              {/* Header logos and title block matching page 10 */}
              <div className="flex justify-between items-center bg-white p-3 rounded-2xl border border-slate-100 shadow-xs">
                <div>
                  <h3 className="text-lg font-black text-slate-800 font-display uppercase tracking-tight">PESANAN SAYA</h3>
                  <span className="text-[10px] text-emerald-600 font-bold block uppercase tracking-wider leading-none mt-0.5">BGN - KAIZEN HIJAU</span>
                </div>
                {/* School logo container representation */}
                <div className="w-10 h-10 rounded-full border border-sky-100 bg-sky-50 flex items-center justify-center p-1 font-bold text-xs text-sky-800 select-none">
                  KIF
                </div>
              </div>

              {/* Delivery state tracking horizontal cards (Page 10 status buttons) */}
              <div className="grid grid-cols-5 bg-white p-2.5 rounded-2xl border border-slate-100 text-center gap-1">
                {(['DI_PROSES', 'DI_KEMAS', 'DI_KIRIM', 'PESANAN_SELESAI', 'PENILAIAN'] as OrderStatus[]).map((status) => {
                  const isActive = activeOrderStatus === status;
                  return (
                    <button
                      key={status}
                      onClick={() => setActiveOrderStatus(status)}
                      className={`py-1.5 px-1 rounded-xl transition flex flex-col items-center justify-center ${
                        isActive
                          ? 'bg-sky-500 text-white shadow-xs'
                          : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-[11px] select-none">
                        {status === 'DI_PROSES' && '⏳'}
                        {status === 'DI_KEMAS' && '📦'}
                        {status === 'DI_KIRIM' && '🚚'}
                        {status === 'PESANAN_SELESAI' && '✅'}
                        {status === 'PENILAIAN' && '⭐'}
                      </span>
                      <span className="text-[8px] font-black tracking-tighter uppercase block mt-1 leading-none font-display">
                        {status.replace('_', ' ')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Specific Delivery Timeline shipment details */}
              <div className="bg-sky-600 text-white p-4 rounded-2xl shadow-xs space-y-1 relative overflow-hidden select-none">
                <div className="absolute -right-2 -bottom-2 opacity-15">
                  <MapPin className="w-24 h-24 text-white" />
                </div>
                <span className="text-[9px] font-bold text-amber-300 tracking-wider block uppercase font-display">ALUR DISTRIBUSI LAYANAN</span>
                <h4 className="text-sm font-semibold uppercase leading-tight font-display">PESANAN SEDANG DI ANTAR</h4>
                <div className="flex items-center gap-2 mt-2 bg-black/10 p-2 rounded-xl border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <p className="text-[10px] text-sky-100 leading-normal">
                    "Katering kurir sudah menuju sekolah, dipantau via GPS gizi pukul 08:15 WIB."
                  </p>
                </div>
              </div>

              {/* Core Order Card Details matching Page 10 */}
              {currentActiveOrder ? (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-4">
                  {/* Delivery Location Section */}
                  <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
                    <span className="p-2 bg-slate-100 text-slate-500 rounded-xl mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Lokasi Penerima</p>
                      <h4 className="text-xs font-bold text-slate-800">{user.schoolName || 'SMP Kosgoro Kota Bogor'}</h4>
                      <p className="text-[10px] text-slate-500 font-medium leading-normal">{user.address}</p>
                    </div>
                  </div>

                  {/* Shipment specs listed neatly */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium font-sans">Penyedia Katering (Kurir)</span>
                      <span className="font-extrabold text-slate-800 font-display">{currentActiveOrder.sender}</span>
                    </div>

                    <div className="flex justify-between items-start text-xs border-t border-slate-50 pt-2">
                      <span className="text-slate-400 font-medium">Boks Makanan Menu</span>
                      <div className="text-right max-w-xs">
                        <span className="font-bold text-slate-800 font-display block uppercase">{currentActiveOrder.menuDay} (Menu Sehat)</span>
                        <span className="text-[11px] text-rose-500 font-bold italic block leading-snug">{currentActiveOrder.menuDetails}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs border-t border-slate-50 pt-2">
                      <span className="text-slate-400 font-medium">Kuantitas Terkirim</span>
                      <span className="font-extrabold text-sky-600 font-display bg-sky-50 px-2.5 py-0.5 rounded-full">{currentActiveOrder.qty} Porsi / Siswa</span>
                    </div>

                    <div className="flex justify-between items-center text-xs border-t border-slate-50 pt-2 font-mono text-[10px]">
                      <span className="text-slate-400 font-medium font-sans">Tanggal Penyerapan</span>
                      <span className="text-slate-600 font-semibold">{currentActiveOrder.date}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs border-t border-slate-50 pt-2">
                      <span className="text-slate-400 font-medium">Nomor validasi QRIS</span>
                      <span className="font-bold text-slate-800 font-mono text-[11px]">{currentActiveOrder.qrCode}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs border-t border-slate-50 pt-2">
                      <span className="text-slate-400 font-medium">Armada Kendaraan</span>
                      <span className="font-semibold text-slate-800">{currentActiveOrder.vehicle}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs border-t border-slate-50 pt-2 font-mono">
                      <span className="text-slate-400 font-medium font-sans">No. Plat Polisi</span>
                      <span className="bg-amber-400 text-sky-950 px-2 py-0.5 rounded-sm font-extrabold text-[10px] tracking-wide">{currentActiveOrder.plateNumber}</span>
                    </div>
                  </div>

                  {/* Interactive Button to sign delivery receipt matching Page 10 */}
                  {currentActiveOrder.status === 'DI_KIRIM' && (
                    <button
                      onClick={() => handleAcceptOrder(currentActiveOrder.id)}
                      className="w-full py-3 px-5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-900 font-extrabold text-xs uppercase tracking-widest rounded-xl transition shadow-md hover:shadow-lg border-b-2 border-amber-600 text-center block"
                      id="orders-btn-accept"
                    >
                      PESANAN DI TERIMA (Konfirmasi)
                    </button>
                  )}

                  {currentActiveOrder.hasRating && (
                    <div className="mt-4 p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <div className="flex gap-1 mb-1 text-amber-400">
                        {Array.from({ length: currentActiveOrder.ratingValue || 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-[11px] italic font-medium text-emerald-800">"{currentActiveOrder.ratingComment}"</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 space-y-2">
                  <span className="text-4xl block font-mono">🥡</span>
                  <h4 className="text-sm font-bold text-slate-800 font-display">Belum ada pesanan aktif kategori ini</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">Silakan pesan melalui menu harian katering atau tunggu jadwal penyerapan makan bergizi esok hari.</p>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 5: SAYA / USER AREA (Page 11 & Page 12 Setup) */}
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 text-left"
              id="tab-profile-container"
            >
              {/* Header Profile Info card representation */}
              <div className="bg-gradient-to-r from-sky-400 to-cyan-500 text-white p-5 rounded-2xl shadow-sm text-center relative overflow-hidden select-none">
                {/* Branding Badge inside top cards */}
                <div className="absolute top-2.5 right-2.5 bg-white/20 backdrop-blur-md border border-white/10 text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {user.role === 'recipient' ? 'Penerima MBG' : 'Pengawas MBG'}
                </div>
                
                <div className="w-20 h-20 rounded-full bg-white p-1 shadow-md mx-auto relative group">
                  <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-3xl font-bold select-none border border-slate-200">
                    {user.role === 'recipient' ? '👦🏻' : '👨'}
                  </div>
                </div>

                <h3 className="text-base font-extrabold font-display leading-tight uppercase mt-2.5">
                  {user.firstName} {user.lastName}
                </h3>
                <span className="text-[10px] text-sky-100 uppercase tracking-widest bg-black/25 px-2.5 py-0.5 rounded-full inline-block mt-1 font-mono">
                  NIK: {user.nisnNik.slice(0, 3)}****
                </span>
                <p className="text-xs font-semibold text-amber-200 mt-1">{user.schoolName}</p>
              </div>

              {/* Settings Trigger Box */}
              <button
                onClick={() => setSettingsOpen(true)}
                className="w-full bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between text-left group hover:border-sky-300 transition-all select-none"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-sky-50 text-sky-600 rounded-xl group-hover:bg-sky-100 transition">
                    <Settings className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-tight">PENGATURAN & PRIVASI AKUN</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Ubah Email, Kata Sandi, Nomor Ponsel, & Alamat Rumah</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </button>

              {/* Riwayat Penyerapan List (Collapsible row) */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block border-b border-slate-100 pb-2">
                  Riwayat Gizi & Ulasan Saya
                </h4>
                <div className="space-y-3">
                  {orders.map(o => (
                    <div key={o.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-sky-800 uppercase tracking-wider">{o.menuDay} Menu</span>
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md font-mono">{o.status}</span>
                      </div>
                      <p className="text-[11px] font-extrabold text-slate-700 leading-tight mt-1">{o.menuDetails}</p>
                      <p className="text-[10px] text-slate-400 font-medium">Boks Terkirim: {o.qty} porsi pada {o.date}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Informational database sheet details with masked privacy details */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3 shadow-xs">
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block border-b border-slate-100 pb-2">Informasi Akun Terdaftar</span>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">Nomor Ponsel</span>
                    <span className="font-bold text-slate-800 font-mono">0813********</span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">NISN / NIK Siswa</span>
                    <span className="font-bold text-slate-800 font-mono">675*******</span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">Alamat Email</span>
                    <span className="font-bold text-slate-800 font-mono">{user.email}</span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">Username Akun</span>
                    <span className="font-bold text-slate-600 font-mono">{user.username}</span>
                  </div>

                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-400 font-medium">Tanggal lahir</span>
                    <span className="font-bold text-slate-800">{user.birthDate.day} {user.birthDate.month} {user.birthDate.year}</span>
                  </div>
                </div>
              </div>

              {/* LOGOUT BUTTON margin */}
              <div className="pt-4">
                <button
                  onClick={onLogout}
                  className="w-full py-4.5 px-6 bg-red-50 hover:bg-red-100 active:scale-98 transition text-red-650 font-extrabold text-xs uppercase tracking-widest rounded-2xl border-2 border-red-200/50 flex items-center justify-center gap-2"
                  id="profile-btn-logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>KELUAR PERANGKAT</span>
                </button>
              </div>
            </motion.div>
          )}

        </main>

        {/* COMPACT FLOATING BAR NAVIGATION BOTTOM TABS */}
        <nav className="sticky bottom-0 bg-white border-t border-slate-100 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-0.5 z-40" id="bottom-pwa-navbar">
          {/* TAB 1: BERANDA */}
          <button
            onClick={() => { setActiveTab('home'); setSettingsOpen(false); }}
            className={`flex flex-col items-center justify-center p-1.5 transition-all ${
              activeTab === 'home' ? 'text-sky-600 scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
            id="nav-tab-home"
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px] font-bold tracking-tight uppercase mt-1">Beranda</span>
          </button>

          {/* TAB 2: MENU */}
          <button
            onClick={() => { setActiveTab('menu'); setSettingsOpen(false); }}
            className={`flex flex-col items-center justify-center p-1.5 transition-all ${
              activeTab === 'menu' ? 'text-sky-600 scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
            id="nav-tab-menu"
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[9px] font-bold tracking-tight uppercase mt-1">Menu</span>
          </button>

          {/* TAB 3: SCAN QRIS BUTTON (Big prominent circle represent Page 9 centerpiece) */}
          <div className="relative flex justify-center -top-3">
            <button
              onClick={() => { setActiveTab('scan'); setSettingsOpen(false); }}
              className={`w-14 h-14 rounded-full flex flex-col items-center justify-center bg-cyan-500 text-slate-900 shadow-lg border-4 border-white active:scale-95 transition-all text-xs font-bold leading-none`}
              id="nav-tab-scan"
            >
              <QrCode className="w-6 h-6 animate-pulse" />
              <span className="text-[8px] font-black tracking-widest block uppercase mt-0.5 leading-none">QRIS</span>
            </button>
          </div>

          {/* TAB 4: PESANAN */}
          <button
            onClick={() => { setActiveTab('orders'); setSettingsOpen(false); }}
            className={`flex flex-col items-center justify-center p-1.5 transition-all ${
              activeTab === 'orders' ? 'text-sky-600 scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
            id="nav-tab-orders"
          >
            <FileText className="w-5 h-5" />
            <span className="text-[9px] font-bold tracking-tight uppercase mt-1">Pesanan</span>
          </button>

          {/* TAB 5: SAYA */}
          <button
            onClick={() => { setActiveTab('profile'); setSettingsOpen(false); }}
            className={`flex flex-col items-center justify-center p-1.5 transition-all ${
              activeTab === 'profile' ? 'text-sky-600 scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
            id="nav-tab-profile"
          >
            <User className="w-5 h-5" />
            <span className="text-[9px] font-bold tracking-tight uppercase mt-1">Saya</span>
          </button>
        </nav>

        {/* INTERACTIVE MODAL FOR READING NUTRITION ARTICLES */}
        <AnimatePresence>
          {selectedArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 relative overflow-y-auto max-h-[85vh] text-left"
              >
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-50 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>

                <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-40 object-cover rounded-xl shadow-xs" />
                
                <span className="text-[9px] font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-2 py-0.5 rounded-full inline-block">
                  {selectedArticle.category} • {selectedArticle.readTime}
                </span>

                <h3 className="text-base font-black text-slate-900 uppercase font-display leading-tight">
                  {selectedArticle.title}
                </h3>

                <p className="text-xs text-slate-650 leading-relaxed font-sans">{selectedArticle.content}</p>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
                  <Info className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span>Program edukasi nutrisi terpadu oleh Kaizen Indonesia Foundation demi pilar generasi emas Nusantara sehat dan giat.</span>
                </div>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="w-full py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl"
                >
                  Selesai Membaca
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MENU DETAIL BREAKDOWN MODAL DETAILS */}
        <AnimatePresence>
          {selectedMenuDay && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-4 text-left"
            >
              <motion.div
                className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 relative"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
              >
                <button
                  onClick={() => setSelectedMenuDay(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍲</span>
                  <div className="text-left">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Detail Gizi Hari</span>
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide leading-none">{selectedMenuDay.dayName}</h3>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Nama Hidangan</span>
                  <p className="font-extrabold text-sky-950 mt-0.5 text-sm uppercase">{selectedMenuDay.title}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 block uppercase">Daftar Bahan & Sajian:</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {selectedMenuDay.items.map((it, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 p-1.5 bg-slate-50 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                        <span className="text-slate-700 leading-none">{it}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated health stats for flawless UI/UX representation of nutritional metrics */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2">
                  <div className="p-2 bg-emerald-50 rounded-xl">
                    <span className="text-[9px] text-emerald-800 font-bold block uppercase">KILOKALORI</span>
                    <p className="font-extrabold text-emerald-900 mt-0.5">580 kCal</p>
                  </div>
                  <div className="p-2 bg-sky-50 rounded-xl">
                    <span className="text-[9px] text-sky-800 font-bold block uppercase">PROTEIN</span>
                    <p className="font-extrabold text-sky-900 mt-0.5">24 Gram</p>
                  </div>
                  <div className="p-2 bg-amber-50 rounded-xl">
                    <span className="text-[9px] text-amber-800 font-bold block uppercase">SERAT ALAM</span>
                    <p className="font-extrabold text-amber-900 mt-0.5">8.5 Gram</p>
                  </div>
                </div>

                <div className="text-center font-semibold text-[10px] text-slate-400">
                  Higienis • Bebas Bahan Pengawet • Rendah Gula & Garam
                </div>

                <button
                  onClick={() => setSelectedMenuDay(null)}
                  className="w-full py-3 bg-slate-800 text-white hover:bg-slate-900 transition font-bold text-xs rounded-xl uppercase tracking-wider"
                >
                  Selesai Meneliti
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ACCOUNT SETTINGS MODAL / DRAWERS (Page 12 Setup representation) */}
        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute inset-0 bg-white z-50 flex flex-col justify-between overflow-y-auto"
            >
              {/* Header setting bar */}
              <div className="bg-slate-100 p-4 border-b border-slate-200 sticky top-0 flex items-center justify-between z-10 text-left">
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="flex items-center gap-1 text-xs text-sky-600 font-bold hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <div className="text-right">
                  <h4 className="text-xs font-black text-slate-800 font-display uppercase tracking-tight">PENGATURAN AKUN</h4>
                  <span className="text-[9px] text-slate-400">Keamanan & Informasi Layanan</span>
                </div>
              </div>

              {/* Setting editing body */}
              <div className="p-5 space-y-6 flex-1 max-w-sm mx-auto w-full text-left">
                {showSettingsSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-250 text-emerald-800 text-xs rounded-xl font-bold">
                    Pengaturan Profil Berhasil Disimpan & Diperbarui!
                  </div>
                )}

                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest block border-b border-slate-150 pb-1">
                    Informasi Kontak & Akun
                  </h4>

                  <form onSubmit={handleUpdateSettings} className="space-y-4">
                    {/* Phone change */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-600 block uppercase">Nomor Ponsel Aktif</label>
                      <input
                        type="text"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                        placeholder="Contoh: 081388331122"
                      />
                    </div>

                    {/* Email change */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-600 block uppercase">Alamat Email Terdaftar</label>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                        placeholder="Contoh: user@example.com"
                      />
                    </div>

                    {/* Address Change */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-600 block uppercase">Alamat pengantaran sesuai KK</label>
                      <textarea
                        rows={2}
                        value={addressInput}
                        onChange={(e) => setAddressInput(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 resize-none"
                        placeholder="Ubah alamat rumah..."
                      />
                    </div>

                    {/* School Name Change */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-600 block uppercase">Institusi / Nama Sekolah</label>
                      <input
                        type="text"
                        value={schoolInput}
                        onChange={(e) => setSchoolInput(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                        placeholder="Ubah nama sekolah..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition"
                    >
                      SIMPAN PERUBAHAN
                    </button>
                  </form>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <h4 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest block">Bantuan & Regulasi</h4>
                  <div className="space-y-2 text-xs">
                    <button
                      type="button"
                      onClick={() => alert('Kebijakan Privasi Terenkripsi: Data gizi dan kesehatan anak dijaga ketat di awan BGN sesuai regulasi PWA.')}
                      className="w-full text-slate-605 text-left hover:underline flex justify-between py-1 border-b border-slate-50"
                    >
                      <span>Ketentuan Kerahasiaan Data</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => alert('Sains Gizi Sehat BGN: Menyediakan asupan karbohidrat kompleks, protein hewani murni, serta vitamin dari kebun Kaizen.')}
                      className="w-full text-slate-605 text-left hover:underline flex justify-between py-1"
                    >
                      <span>Panduan Nutrisi BGN RI</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Force KELUAR button at bottom settings margin */}
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => {
                    onLogout();
                    setSettingsOpen(false);
                  }}
                  className="w-full py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase rounded-xl transition"
                >
                  KELUAR AKUN
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* INTERACTIVE STAR FEEDBACK MODAL (Page 10 Rating transition) */}
        <AnimatePresence>
          {ratingOrderTarget && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 z-55 flex items-center justify-center p-4 text-left"
            >
              <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase font-display border-b border-slate-100 pb-2">
                  Penilaian & Ulasan Gizi Makanan
                </h3>
                <p className="text-xs text-slate-500">
                  Tolong berikan bintang kepuasan gizi dan ulasan anda untuk sekolah <span className="font-bold text-slate-800">{ratingOrderTarget.sender}</span>.
                </p>

                {/* Rating selection stars */}
                <div className="flex justify-center gap-2 py-2">
                  {[1, 2, 3, 4, 5].map((str) => (
                    <button
                      key={str}
                      type="button"
                      onClick={() => setTempRatingStars(str)}
                      className="hover:scale-110 transition"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          str <= tempRatingStars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Optional comment text */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 block uppercase">Ulasan Tambahan (Kebersihan / Rasa)</label>
                  <textarea
                    rows={3}
                    value={tempRatingComment}
                    onChange={(e) => setTempRatingComment(e.target.value)}
                    placeholder="Contoh: Makanan sangat lezat dan berprotein hewani tim berkualitas!"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 resize-none font-sans"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setRatingOrderTarget(null)}
                    type="button"
                    className="flex-1 py-2.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSubmitRating}
                    type="button"
                    className="flex-1 py-2.5 bg-sky-600 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    Serahkan Ulasan
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SUPERVISOR VIEW: AREA PELAYANAN MAP SIMULATION */}
        <AnimatePresence>
          {showAreaModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-4 text-left"
            >
              <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-widest font-display">Area Pelayanan KIF</span>
                  <button onClick={() => setShowAreaModal(false)} className="text-slate-400">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-slate-900 rounded-xl h-44 text-white p-3 flex flex-col justify-between relative overflow-hidden select-none">
                  {/* Mock beautiful abstract visual vector diagram of GPS Route */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <path d="M10,80 Q40,10 60,60 T90,20" fill="none" stroke="white" strokeWidth="2" strokeDasharray="3" />
                      <circle cx="10" cy="80" r="5" fill="red" />
                      <circle cx="60" cy="60" r="4" fill="cyan" />
                      <circle cx="90" cy="20" r="5" fill="green" />
                    </svg>
                  </div>

                  <div className="text-left">
                    <span className="text-[8px] bg-sky-500 text-slate-950 font-bold px-2 py-0.5 rounded-full uppercase">Peta Transit Kurir</span>
                    <h5 className="text-[11px] font-extrabold mt-1">Sektor Bantarjati - Bogor Utara</h5>
                  </div>

                  <div className="text-right text-[10px] text-cyan-300 font-mono">
                    Jarak Katering ke Sekolah: 1.8 KM
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase">Sekolah Tergabung Program Gizi:</h4>
                  <ul className="text-xs space-y-1.5 text-slate-600">
                    <li className="flex items-center gap-1.5 font-semibold text-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                      <span>SMP Kosgoro Kota Bogor (120 porsi)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                      <span>SDN Bantarjati 3 (185 porsi)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-300" />
                      <span>Madrasah Ibtidaiyah Kaizen (Menunggu - 90 porsi)</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => setShowAreaModal(false)}
                  className="w-full py-2.5 bg-slate-800 text-white text-xs font-bold rounded-xl uppercase"
                >
                  Selesai Memantau
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SUPERVISOR VIEW: LAPORAN KEUANGAN MODAL */}
        <AnimatePresence>
          {showFinanceModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-4 text-left"
            >
              <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-widest font-display">Laporan Anggaran MBG</span>
                  <button onClick={() => setShowFinanceModal(false)} className="text-slate-400">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Realistic beautiful finances data */}
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-3 bg-green-50 border border-green-100 rounded-xl">
                    <span className="text-[10px] text-green-800 font-bold block">PAGU SUBSIDI</span>
                    <p className="font-extrabold text-sm text-green-950 mt-1">Rp 15.000 / Porsi</p>
                  </div>
                  <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl">
                    <span className="text-[10px] text-sky-800 font-bold block">TOTAL DISERAP</span>
                    <p className="font-extrabold text-sm text-sky-950 mt-1">Rp 1.800.000 / Hari</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-700 uppercase">Rincian Alokasi Per Porsi:</h4>
                  <div className="space-y-1.5 text-slate-600 font-mono text-[11px]">
                    <div className="flex justify-between">
                      <span>1. Karbohidrat & Lauk Hewani</span>
                      <span className="font-bold text-slate-800">Rp 8.500</span>
                    </div>
                    <div className="flex justify-between">
                      <span>2. Sayuran & Buah Segar</span>
                      <span className="font-bold text-slate-800">Rp 3.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>3. Susu & Suplementasi</span>
                      <span className="font-bold text-slate-800">Rp 2.500</span>
                    </div>
                    <div className="flex justify-between border-t border-dashed border-slate-200 pt-1">
                      <span className="font-sans font-semibold text-slate-700">4. Kemasan Ramah Lingkungan</span>
                      <span className="font-bold text-slate-800">Rp 1.000</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl text-[10px] text-slate-500 leading-normal flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />
                  <span>Diaudit ketat secara mingguan oleh Koordinator Wilayah Kaizen Green Foundation & Dinas Kesehatan BGN RI.</span>
                </div>

                <button
                  onClick={() => setShowFinanceModal(false)}
                  className="w-full py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl uppercase"
                >
                  Selesai Meneliti Keuangan
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
