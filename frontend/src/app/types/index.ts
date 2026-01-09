// Types untuk aplikasi Warung Makan EL

export type UserRole = 'customer' | 'cashier' | 'admin';

export interface User {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  name: string;
  createdAt: Date;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'makanan' | 'minuman';
  imageUrl: string;
  available: boolean;
  isFavorite?: boolean; // Untuk highlight menu favorit
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus = 'pending' | 'paid' | 'cancelled';
export type OrderType = 'dine-in' | 'takeaway';
export type PaymentMethod = 'cash' | 'qris' | 'bca' | 'bri' | 'bni' | 'mandiri';

export interface Order {
  id: string;
  orderNumber: string;
  customerName?: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  orderType: OrderType; // Dine In atau Take Away
  tableNumber?: string; // Untuk Dine In
  createdAt: Date;
  paymentMethod?: PaymentMethod;
  paymentProof?: string; // URL bukti transfer
  paymentStatus?: 'waiting' | 'confirmed' | 'rejected'; // Status konfirmasi pembayaran
  paidAt?: Date;
  cashierId?: string;
  cashierName?: string;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  cashReceived?: number;
  change?: number;
  paidAt: Date;
  cashierId: string;
  cashierName: string;
}

export interface SalesReport {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  orders: Order[];
}

// Payment Settings (dikelola Admin)
export interface PaymentSettings {
  qris: {
    enabled: boolean;
    qrImageUrl: string;
  };
  bca: {
    enabled: boolean;
    accountNumber: string;
    accountName: string;
  };
  bri: {
    enabled: boolean;
    accountNumber: string;
    accountName: string;
  };
  bni: {
    enabled: boolean;
    accountNumber: string;
    accountName: string;
  };
  mandiri: {
    enabled: boolean;
    accountNumber: string;
    accountName: string;
  };
}