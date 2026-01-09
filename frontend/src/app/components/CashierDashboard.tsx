import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useApp } from '../context/AppContext';
import { LogOut, Receipt, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { PaymentDialog } from './PaymentDialog';
import { Order } from '../types';

interface CashierDashboardProps {
  onNavigate: (page: string) => void;
}

export const CashierDashboard: React.FC<CashierDashboardProps> = ({ onNavigate }) => {
  const { currentUser, logout, orders } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const paidOrders = orders.filter(order => order.status === 'paid');

  const todayRevenue = paidOrders
    .filter(order => {
      const orderDate = new Date(order.paidAt || order.createdAt);
      const today = new Date();
      return orderDate.toDateString() === today.toDateString();
    })
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const handleProcessPayment = (order: Order) => {
    setSelectedOrder(order);
    setShowPaymentDialog(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl">Dashboard Kasir</h1>
              <p className="text-gray-600">Selamat datang, {currentUser?.name}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Pesanan Menunggu</CardTitle>
              <Clock className="w-5 h-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{pendingOrders.length}</div>
              <p className="text-sm text-gray-600">Perlu diproses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Pesanan Lunas</CardTitle>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{paidOrders.length}</div>
              <p className="text-sm text-gray-600">Total pesanan dibayar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Pendapatan Hari Ini</CardTitle>
              <DollarSign className="w-5 h-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{formatPrice(todayRevenue)}</div>
              <p className="text-sm text-gray-600">Total penjualan hari ini</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Orders */}
        <div className="mb-8">
          <h2 className="text-xl mb-4">Pesanan Menunggu Pembayaran</h2>
          {pendingOrders.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                Tidak ada pesanan yang menunggu pembayaran
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl">{order.orderNumber}</h3>
                          <Badge variant="secondary">
                            {order.status === 'pending' ? 'Menunggu Pembayaran' : order.status}
                          </Badge>
                        </div>
                        <p className="text-gray-600">
                          Pelanggan: {order.customerName || 'Umum'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 mb-1">Total</p>
                        <p className="text-2xl text-orange-600">{formatPrice(order.totalAmount)}</p>
                      </div>
                    </div>

                    <div className="border-t pt-4 mb-4">
                      <p className="text-sm mb-2">Item Pesanan:</p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>
                              {item.quantity}x {item.menuItem.name}
                            </span>
                            <span className="text-gray-600">
                              {formatPrice(item.menuItem.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={() => handleProcessPayment(order)}
                    >
                      <Receipt className="w-5 h-5 mr-2" />
                      Proses Pembayaran
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recent Paid Orders */}
        <div>
          <h2 className="text-xl mb-4">Riwayat Pembayaran Terakhir</h2>
          {paidOrders.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                Belum ada riwayat pembayaran
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {paidOrders.slice(0, 5).map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span>{order.orderNumber}</span>
                          <Badge variant="default" className="bg-green-600">
                            Lunas
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {order.customerName} • {order.paymentMethod?.toUpperCase()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(order.paidAt || order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg">{formatPrice(order.totalAmount)}</p>
                        <p className="text-xs text-gray-500">
                          Kasir: {order.cashierName}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment Dialog */}
      {selectedOrder && (
        <PaymentDialog
          open={showPaymentDialog}
          onClose={() => {
            setShowPaymentDialog(false);
            setSelectedOrder(null);
          }}
          order={selectedOrder}
        />
      )}
    </div>
  );
};
