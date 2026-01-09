import { User, MenuItem, Order, PaymentSettings } from '../types';

// Mock Users - dalam produksi, ini akan dari database PostgreSQL
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Administrator',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    username: 'kasir1',
    password: 'kasir123',
    role: 'cashier',
    name: 'Kasir Satu',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '3',
    username: 'kasir2',
    password: 'kasir123',
    role: 'cashier',
    name: 'Kasir Dua',
    createdAt: new Date('2024-01-01')
  }
];

// Mock Menu Items - data menu makanan dan minuman
export const mockMenuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Nasi Goreng Special',
    description: 'Nasi goreng dengan telur, ayam, dan sayuran segar',
    price: 25000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1647093953000-9065ed6f85ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwZ29yZW5nJTIwZnJpZWQlMjByaWNlfGVufDF8fHx8MTc2NjkzMTEyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    isFavorite: true // Menu favorit
  },
  {
    id: 'm2',
    name: 'Mie Goreng',
    description: 'Mie goreng dengan bumbu khas dan topping lengkap',
    price: 20000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1680675494363-75bbf9838a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWUlMjBnb3JlbmclMjBub29kbGVzfGVufDF8fHx8MTc2NjkwNDcxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    available: true
  },
  {
    id: 'm3',
    name: 'Rendang Daging',
    description: 'Daging sapi rendang dengan bumbu rempah pilihan',
    price: 35000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1545247181-516773cae754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5kYW5nJTIwYmVlZiUyMGN1cnJ5fGVufDF8fHx8MTc2NjkzMTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    isFavorite: true // Menu favorit
  },
  {
    id: 'm4',
    name: 'Sate Ayam',
    description: '10 tusuk sate ayam dengan bumbu kacang dan lontong',
    price: 30000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1744175331258-f4758acce6ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRlJTIwc2F0YXklMjBza2V3ZXJzfGVufDF8fHx8MTc2Njk4NDUyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    isFavorite: true // Menu favorit
  },
  {
    id: 'm5',
    name: 'Nasi Putih',
    description: 'Nasi putih pulen',
    price: 5000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400',
    available: true
  },
  {
    id: 'm6',
    name: 'Ayam Goreng',
    description: 'Ayam goreng crispy dengan bumbu rahasia',
    price: 28000,
    category: 'makanan',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400',
    available: true
  },
  {
    id: 'd1',
    name: 'Es Teh Manis',
    description: 'Teh manis dingin segar',
    price: 5000,
    category: 'minuman',
    imageUrl: 'https://images.unsplash.com/photo-1632487607418-eb0e280069fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWglMjB0YXJpayUyMHRlYSUyMGRyaW5rfGVufDF8fHx8MTc2Njk4NDUyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    isFavorite: true // Menu favorit
  },
  {
    id: 'd2',
    name: 'Es Jeruk',
    description: 'Jus jeruk segar dengan es batu',
    price: 8000,
    category: 'minuman',
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    available: true
  },
  {
    id: 'd3',
    name: 'Teh Hangat',
    description: 'Teh hangat manis',
    price: 4000,
    category: 'minuman',
    imageUrl: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
    available: true
  },
  {
    id: 'd4',
    name: 'Kopi Hitam',
    description: 'Kopi hitam original tanpa gula',
    price: 7000,
    category: 'minuman',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    available: true
  },
  {
    id: 'd5',
    name: 'Jus Alpukat',
    description: 'Jus alpukat creamy dengan susu',
    price: 12000,
    category: 'minuman',
    imageUrl: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400',
    available: true
  }
];

// Mock Orders - data pesanan untuk testing
export const mockOrders: Order[] = [
  {
    id: 'o1',
    orderNumber: 'WM-001',
    customerName: 'Pelanggan 1',
    items: [
      { menuItem: mockMenuItems[0], quantity: 2 },
      { menuItem: mockMenuItems[6], quantity: 2 }
    ],
    totalAmount: 60000,
    status: 'pending',
    orderType: 'dine-in',
    tableNumber: '5',
    createdAt: new Date('2024-12-29T08:30:00')
  },
  {
    id: 'o2',
    orderNumber: 'WM-002',
    customerName: 'Pelanggan 2',
    items: [
      { menuItem: mockMenuItems[2], quantity: 1 },
      { menuItem: mockMenuItems[7], quantity: 1 }
    ],
    totalAmount: 43000,
    status: 'paid',
    orderType: 'takeaway',
    createdAt: new Date('2024-12-29T09:15:00'),
    paymentMethod: 'cash',
    paidAt: new Date('2024-12-29T09:20:00'),
    cashierId: '2',
    cashierName: 'Kasir Satu'
  }
];

// Default Payment Settings
export const defaultPaymentSettings: PaymentSettings = {
  qris: {
    enabled: true,
    qrImageUrl: 'https://via.placeholder.com/300x300.png?text=QRIS+Code'
  },
  bca: {
    enabled: true,
    accountNumber: '1234567890',
    accountName: 'Warung Makan EL'
  },
  bri: {
    enabled: true,
    accountNumber: '0987654321',
    accountName: 'Warung Makan EL'
  },
  bni: {
    enabled: true,
    accountNumber: '5555666677',
    accountName: 'Warung Makan EL'
  },
  mandiri: {
    enabled: true,
    accountNumber: '1111222233',
    accountName: 'Warung Makan EL'
  }
};

// Helper functions untuk generate ID
export const generateOrderNumber = () => {
  const timestamp = Date.now();
  return `WM-${timestamp.toString().slice(-6)}`;
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 11);
};