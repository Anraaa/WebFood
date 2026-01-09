import React from 'react';
import { Order } from '../types';

interface ReceiptPrintProps {
  order: Order & {
    cashReceived?: number;
    change?: number;
  };
}

export const ReceiptPrint: React.FC<ReceiptPrintProps> = ({ order }) => {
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
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date(date));
  };

  return (
    <div className="receipt bg-white p-4 font-mono text-sm max-w-sm mx-auto border">
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="text-lg mb-1">WARUNG MAKAN EL</h2>
        <p className="text-xs">Jl. Contoh No. 123</p>
        <p className="text-xs">Telp: (021) 12345678</p>
      </div>

      <div className="border-t border-b border-dashed py-2 mb-2">
        <div className="flex justify-between text-xs">
          <span>No. Pesanan</span>
          <span>{order.orderNumber}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span>Tanggal</span>
          <span>{formatDate(order.paidAt || order.createdAt)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span>Kasir</span>
          <span>{order.cashierName}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span>Pelanggan</span>
          <span>{order.customerName || 'Umum'}</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-2">
        {order.items.map((item, idx) => (
          <div key={idx} className="mb-2">
            <div className="flex justify-between">
              <span>{item.menuItem.name}</span>
              <span>{formatPrice(item.menuItem.price * item.quantity)}</span>
            </div>
            <div className="text-xs text-gray-600">
              {item.quantity} x {formatPrice(item.menuItem.price)}
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="border-t border-dashed pt-2 mb-2">
        <div className="flex justify-between">
          <span>TOTAL</span>
          <span>{formatPrice(order.totalAmount)}</span>
        </div>
        
        {order.paymentMethod === 'cash' && order.cashReceived && (
          <>
            <div className="flex justify-between text-xs">
              <span>Tunai</span>
              <span>{formatPrice(order.cashReceived)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Kembalian</span>
              <span>{formatPrice(order.change || 0)}</span>
            </div>
          </>
        )}
        
        <div className="flex justify-between text-xs mt-1">
          <span>Metode</span>
          <span className="uppercase">{order.paymentMethod}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs border-t border-dashed pt-2">
        <p className="mb-1">Terima kasih atas kunjungan Anda!</p>
        <p>Selamat menikmati hidangan</p>
      </div>
    </div>
  );
};
