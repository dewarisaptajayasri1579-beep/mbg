export type UserRole = 'recipient' | 'supervisor';

export type ScreenType =
  | 'splash'
  | 'portal'
  | 'login'
  | 'register'
  | 'forgot_password'
  | 'home'
  | 'menu'
  | 'scan'
  | 'orders'
  | 'profile'
  | 'settings';

export interface UserAccount {
  firstName: string;
  lastName: string;
  nisnNik: string;
  birthPlace: string;
  birthDate: {
    day: string;
    month: string;
    year: string;
  };
  address: string;
  role: UserRole;
  recipientType?: 'balita' | 'pelajar' | 'ibu_hamil' | 'ibu_menyusui';
  schoolName?: string;
  username: string;
  phone: string;
  email: string;
}

export interface MenuItem {
  dayName: string;
  title: string;
  items: string[];
  color: string;
  imageAlt: string;
}

export type OrderStatus = 'DI_PROSES' | 'DI_KEMAS' | 'DI_KIRIM' | 'PESANAN_SELESAI' | 'PENILAIAN';

export interface OrderItem {
  id: string;
  sender: string;
  menuDay: string;
  menuDetails: string;
  qty: number;
  date: string;
  qrCode: string;
  vehicle: string;
  plateNumber: string;
  status: OrderStatus;
  hasRating?: boolean;
  ratingValue?: number;
  ratingComment?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  content: string;
  readTime: string;
  imageUrl: string;
}
