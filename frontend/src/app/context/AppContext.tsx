import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, MenuItem, Order, OrderItem, PaymentSettings } from '../types';
import { mockUsers, mockMenuItems, mockOrders, defaultPaymentSettings, generateOrderNumber, generateId } from '../data/mockData';

interface AppContextType {
  // Auth
  currentUser: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // Menu
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status'], paymentData?: any) => void;
  
  // Cart (untuk pelanggan)
  cart: OrderItem[];
  addToCart: (menuItem: MenuItem) => void;
  removeFromCart: (menuItemId: string) => void;
  updateCartQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Users Management (Admin)
  users: User[];
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => { success: boolean; message?: string };
  canDeleteUser: (userId: string) => { canDelete: boolean; message?: string };
  
  // Payment Settings (Admin)
  paymentSettings: PaymentSettings;
  updatePaymentSettings: (settings: Partial<PaymentSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuItems);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>(defaultPaymentSettings);

  // Auth Functions
  const login = (username: string, password: string): boolean => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
  };

  // Menu Functions
  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: generateId()
    };
    setMenuItems([...menuItems, newItem]);
  };

  const updateMenuItem = (id: string, item: Partial<MenuItem>) => {
    setMenuItems(menuItems.map(m => m.id === id ? { ...m, ...item } : m));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(m => m.id !== id));
  };

  // Order Functions
  const addOrder = (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => {
    const newOrder: Order = {
      ...order,
      id: generateId(),
      orderNumber: generateOrderNumber(),
      createdAt: new Date()
    };
    setOrders([newOrder, ...orders]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status'], paymentData?: any) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            status,
            ...paymentData
          } 
        : order
    ));
  };

  // Cart Functions
  const addToCart = (menuItem: MenuItem) => {
    const existingItem = cart.find(item => item.menuItem.id === menuItem.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.menuItem.id === menuItem.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { menuItem, quantity: 1 }]);
    }
  };

  const removeFromCart = (menuItemId: string) => {
    setCart(cart.filter(item => item.menuItem.id !== menuItemId));
  };

  const updateCartQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(menuItemId);
    } else {
      setCart(cart.map(item => 
        item.menuItem.id === menuItemId 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // User Management Functions with Validation Rules
  const canDeleteUser = (userId: string): { canDelete: boolean; message?: string } => {
    const user = users.find(u => u.id === userId);
    if (!user) {
      return { canDelete: false, message: 'Pengguna tidak ditemukan' };
    }

    // Count users by role
    const adminCount = users.filter(u => u.role === 'admin').length;
    const cashierCount = users.filter(u => u.role === 'cashier').length;

    // Rule: Tidak bisa menghapus admin terakhir
    if (user.role === 'admin' && adminCount <= 1) {
      return { 
        canDelete: false, 
        message: 'Akun ini tidak dapat dihapus karena hanya tersisa satu Admin aktif.' 
      };
    }

    // Rule: Tidak bisa menghapus kasir terakhir
    if (user.role === 'cashier' && cashierCount <= 1) {
      return { 
        canDelete: false, 
        message: 'Akun ini tidak dapat dihapus karena hanya tersisa satu Kasir aktif.' 
      };
    }

    return { canDelete: true };
  };

  const addUser = (user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: generateId(),
      createdAt: new Date()
    };
    setUsers([...users, newUser]);
  };

  const updateUser = (id: string, userUpdate: Partial<User>) => {
    // If role is being changed, validate
    if (userUpdate.role) {
      const user = users.find(u => u.id === id);
      if (user) {
        const adminCount = users.filter(u => u.role === 'admin').length;
        const cashierCount = users.filter(u => u.role === 'cashier').length;

        // Rule: Tidak bisa mengubah role admin terakhir
        if (user.role === 'admin' && userUpdate.role !== 'admin' && adminCount <= 1) {
          throw new Error('Tidak dapat mengubah role karena hanya tersisa satu Admin aktif.');
        }

        // Rule: Tidak bisa mengubah role kasir terakhir
        if (user.role === 'cashier' && userUpdate.role !== 'cashier' && cashierCount <= 1) {
          throw new Error('Tidak dapat mengubah role karena hanya tersisa satu Kasir aktif.');
        }
      }
    }

    setUsers(users.map(u => u.id === id ? { ...u, ...userUpdate } : u));
  };

  const deleteUser = (id: string): { success: boolean; message?: string } => {
    const validation = canDeleteUser(id);
    if (!validation.canDelete) {
      return { success: false, message: validation.message };
    }

    setUsers(users.filter(u => u.id !== id));
    return { success: true };
  };

  // Payment Settings Functions
  const updatePaymentSettings = (settings: Partial<PaymentSettings>) => {
    setPaymentSettings({ ...paymentSettings, ...settings });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        orders,
        addOrder,
        updateOrderStatus,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        users,
        addUser,
        updateUser,
        deleteUser,
        canDeleteUser,
        paymentSettings,
        updatePaymentSettings
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};