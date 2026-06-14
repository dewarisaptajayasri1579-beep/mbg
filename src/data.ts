import { MenuItem, UserAccount, ArticleItem, OrderItem } from './types';

export const DEFAULT_RECIPIENT_USER: UserAccount = {
  firstName: 'M. Rizky',
  lastName: 'Putra',
  nisnNik: '675283491',
  birthPlace: 'Bogor',
  birthDate: { day: '29', month: 'November', year: '2017' },
  address: 'Jl. Raya Pajajaran No.217 A, RT.02/RW.14, Bantarjati, Kec. Bogor Utara',
  role: 'recipient',
  recipientType: 'pelajar',
  schoolName: 'SMP Kosgoro Kota Bogor',
  username: 'rizkyputra17',
  phone: '081388776655',
  email: 'rizkyputra@gmail.com'
};

export const DEFAULT_SUPERVISOR_USER: UserAccount = {
  firstName: 'Bapak',
  lastName: 'Tiktok',
  nisnNik: '32710123456789',
  birthPlace: 'Bogor',
  birthDate: { day: '12', month: 'Agustus', year: '1985' },
  address: 'Perumahan Yasmin Sektor 3, Curug, Kec. Bogor Barat',
  role: 'supervisor',
  schoolName: 'Sekolah Wilayah Bogor Utara',
  username: 'tiktok98_',
  phone: '085712123434',
  email: 'bapak.tiktok@kaizenhijau.or.id'
};

export const WEEKLY_MENU: MenuItem[] = [
  {
    dayName: 'SENIN',
    title: 'Nasi Tim & Ayam Steam',
    items: ['Nasi Tim', 'Ayam Steam', 'Sop Kacang Merah', 'Jus Semangka', 'Susu Segar'],
    color: '#0ea5e9', // Teal-sky
    imageAlt: 'Nasi tim dengan sayuran kukus dan semangkuk buah semangka'
  },
  {
    dayName: 'SELASA',
    title: 'Bubur Gurih & Telur Puyuh',
    items: ['Bubur Nasi', 'Telor Puyuh', 'Cah Ayam Brokoli', 'Jus Jeruk', 'Minuman Yakult'],
    color: '#06b6d4', // Cyan
    imageAlt: 'Bubur hangat disajikan dengan sate telur puyuh dan brokoli segar'
  },
  {
    dayName: 'RABU',
    title: 'Bubur Sumsum & Mie Spesial',
    items: ['Bubur Sumsum', 'Mie Goreng Special', 'Schotel Sayuran', 'Jus Melon', 'Yogurt Lembut'],
    color: '#10b981', // Emerald
    imageAlt: 'Bubur sumsum lembut bersanding mie uap kaya sayur'
  },
  {
    dayName: 'KAMIS',
    title: 'Bubur Kacang Hijau & Katsu',
    items: ['Bubur Kacang Hijau', 'Chicken Katsu', 'Mes Kentang', 'Jus Kurma', 'Susu Cokelat'],
    color: '#84cc16', // Lime
    imageAlt: 'Menu bergizi katsu renyah ditemani sup kacang hijau hangat'
  },
  {
    dayName: 'JUMAT',
    title: 'Kentang Rebus & Ayam Kentucky',
    items: ['Kentang Rebus', 'Ayam Kentucky', 'Puding Cokelat', 'Jus Buah Naga', 'Susu Kedelai'],
    color: '#f59e0b', // Amber
    imageAlt: 'Kentang lembut dengan ayam goreng renyah kaya gizi'
  },
  {
    dayName: 'SABTU',
    title: 'Nasi Merah & Hati Ayam',
    items: ['Nasi Merah', 'Hati Ayam Tumis', 'Sop Ceker Hangat', 'Jus Pepaya', 'Sop Buah Segar'],
    color: '#ec4899', // Pink
    imageAlt: 'Nasi merah sehat lengkap bersanding tumis hati dan sop hangat'
  }
];

export const MOCK_ORDERS: OrderItem[] = [
  {
    id: 'ord-1',
    sender: 'PT. Tamsarnas',
    menuDay: 'Senin',
    menuDetails: 'Nasi tim, Ayam steam, Sop kacang merah, Jus semangka, Susu',
    qty: 120,
    date: '14 Jun 2026 | 08:15:00 WIB',
    qrCode: '52445893258400',
    vehicle: 'Grand Max hitam',
    plateNumber: 'F 5284 GEP',
    status: 'DI_KIRIM'
  },
  {
    id: 'ord-2',
    sender: 'PT. Tamsarnas',
    menuDay: 'Sabtu',
    menuDetails: 'Nasi Merah, Hati Ayam, Sop Ceker, Jus Pepaya, Sop Buah',
    qty: 120,
    date: '13 Jun 2026 | 12:00:00 WIB',
    qrCode: '52445893258311',
    vehicle: 'L300 Box Perak',
    plateNumber: 'B 9110 TZN',
    status: 'PESANAN_SELESAI',
    hasRating: true,
    ratingValue: 5,
    ratingComment: 'Makanan sangat lezat dan tiba tepat pada waktunya di sekolah! Kebersihan terjaga dengan baik.'
  }
];

export const NUTRITION_ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    title: 'Pentingnya Sarapan Bergizi bagi Fokus Belajar Anak',
    category: 'Nutrisi Anak',
    readTime: '3 Menit Baca',
    content: 'Sarapan sebelum berangkat sekolah terbukti meningkatkan konsentrasi, memori jangka pendek, serta stabilitas emosi anak selama menerima materi pelajaran di kelas.',
    imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'art-2',
    title: 'Mengapa Menu MBG Menggunakan Susu & Vitamin Alami?',
    category: 'Sains Makanan',
    readTime: '4 Menit Baca',
    content: 'Susu segar menyediakan kalsium penting bagi perkembangan tulang yang kuat, sementara jus buah murni mengandung antioksidan alami serta vitamin esensial yang meningkatkan kekebalan tubuh.',
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'art-3',
    title: 'Tips Gaya Hidup Aktif: Olahraga 15 Menit Sehari',
    category: 'Gaya Hidup',
    readTime: '5 Menit Baca',
    content: 'Latihan fisik sederhana seperti jalan cepat, senam pagi, atau bermain sepeda dapat melatih kardiovaskular anak agar tubuh tidak mudah lelah selama berkegiatan di sekolah.',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=60'
  }
];
