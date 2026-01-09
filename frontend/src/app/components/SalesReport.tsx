import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useApp } from '../context/AppContext';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DollarSign, ShoppingCart, TrendingUp, Download, Printer } from 'lucide-react';
import { Order } from '../types';

export const SalesReport: React.FC = () => {
  const { orders } = useApp();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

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

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    if (order.status !== 'paid') return false;
    
    const orderDate = new Date(order.paidAt || order.createdAt);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    if (start && orderDate < start) return false;
    if (end && orderDate > end) return false;

    return true;
  });

  // Calculate statistics
  const totalOrders = filteredOrders.length;
  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Group by date
  const salesByDate = filteredOrders.reduce((acc, order) => {
    const date = new Date(order.paidAt || order.createdAt).toLocaleDateString('id-ID');
    if (!acc[date]) {
      acc[date] = {
        date,
        orders: 0,
        revenue: 0
      };
    }
    acc[date].orders += 1;
    acc[date].revenue += order.totalAmount;
    return acc;
  }, {} as Record<string, { date: string; orders: number; revenue: number }>);

  const dailySales = Object.values(salesByDate).sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Top menu items
  const menuSales = filteredOrders.reduce((acc, order) => {
    order.items.forEach(item => {
      const menuName = item.menuItem.name;
      if (!acc[menuName]) {
        acc[menuName] = {
          name: menuName,
          quantity: 0,
          revenue: 0
        };
      }
      acc[menuName].quantity += item.quantity;
      acc[menuName].revenue += item.menuItem.price * item.quantity;
    });
    return acc;
  }, {} as Record<string, { name: string; quantity: number; revenue: number }>);

  const topMenus = Object.values(menuSales)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 10);

  const handleExport = () => {
    const csvContent = [
      ['Tanggal', 'No. Pesanan', 'Pelanggan', 'Total', 'Metode Pembayaran', 'Kasir'].join(','),
      ...filteredOrders.map(order => [
        formatDate(order.paidAt || order.createdAt),
        order.orderNumber,
        order.customerName || 'Umum',
        order.totalAmount,
        order.paymentMethod?.toUpperCase() || '-',
        order.cashierName || '-'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-penjualan-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">Laporan Penjualan</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Laporan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Tanggal Mulai</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="endDate">Tanggal Akhir</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          {(startDate || endDate) && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => {
                setStartDate('');
                setEndDate('');
              }}
            >
              Reset Filter
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Pesanan</CardTitle>
            <ShoppingCart className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{totalOrders}</div>
            <p className="text-sm text-gray-600">Transaksi berhasil</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Pendapatan</CardTitle>
            <DollarSign className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{formatPrice(totalRevenue)}</div>
            <p className="text-sm text-gray-600">Revenue total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Rata-rata per Pesanan</CardTitle>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{formatPrice(averageOrderValue)}</div>
            <p className="text-sm text-gray-600">Average order value</p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Sales */}
      <Card>
        <CardHeader>
          <CardTitle>Penjualan Harian</CardTitle>
        </CardHeader>
        <CardContent>
          {dailySales.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Tidak ada data penjualan</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-right">Jumlah Pesanan</TableHead>
                    <TableHead className="text-right">Total Pendapatan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dailySales.map((day, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{day.date}</TableCell>
                      <TableCell className="text-right">{day.orders}</TableCell>
                      <TableCell className="text-right">{formatPrice(day.revenue)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Top Menu Items */}
      <Card>
        <CardHeader>
          <CardTitle>Menu Terlaris</CardTitle>
        </CardHeader>
        <CardContent>
          {topMenus.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Tidak ada data menu</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Menu</TableHead>
                    <TableHead className="text-right">Terjual</TableHead>
                    <TableHead className="text-right">Pendapatan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topMenus.map((menu, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{menu.name}</TableCell>
                      <TableCell className="text-right">{menu.quantity} porsi</TableCell>
                      <TableCell className="text-right">{formatPrice(menu.revenue)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Details */}
      <Card>
        <CardHeader>
          <CardTitle>Detail Transaksi</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredOrders.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Tidak ada transaksi</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>No. Pesanan</TableHead>
                    <TableHead>Pelanggan</TableHead>
                    <TableHead>Metode</TableHead>
                    <TableHead>Kasir</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="text-sm">
                        {formatDate(order.paidAt || order.createdAt)}
                      </TableCell>
                      <TableCell>{order.orderNumber}</TableCell>
                      <TableCell>{order.customerName || 'Umum'}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="uppercase">
                          {order.paymentMethod}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{order.cashierName}</TableCell>
                      <TableCell className="text-right">
                        {formatPrice(order.totalAmount)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
