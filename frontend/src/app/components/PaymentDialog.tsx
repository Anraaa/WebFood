import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { toast } from 'sonner';
import { Printer } from 'lucide-react';
import { ReceiptPrint } from './ReceiptPrint';

interface PaymentDialogProps {
  open: boolean;
  onClose: () => void;
  order: Order;
}

export const PaymentDialog: React.FC<PaymentDialogProps> = ({ open, onClose, order }) => {
  const { currentUser, updateOrderStatus } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'transfer' | 'qris'>('cash');
  const [cashReceived, setCashReceived] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const cashReceivedNum = parseFloat(cashReceived) || 0;
  const change = cashReceivedNum - order.totalAmount;

  const handlePayment = () => {
    if (paymentMethod === 'cash' && cashReceivedNum < order.totalAmount) {
      toast.error('Uang yang diterima kurang dari total pembayaran!');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      updateOrderStatus(order.id, 'paid', {
        paymentMethod,
        paidAt: new Date(),
        cashierId: currentUser?.id,
        cashierName: currentUser?.name,
        ...(paymentMethod === 'cash' && {
          cashReceived: cashReceivedNum,
          change: change
        })
      });

      setIsProcessing(false);
      toast.success('Pembayaran berhasil diproses!');
      setShowReceipt(true);
    }, 1000);
  };

  const handlePrint = () => {
    const printContent = receiptRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '', 'height=600,width=400');
    if (!printWindow) return;

    printWindow.document.write('<html><head><title>Struk Pembayaran</title>');
    printWindow.document.write('<style>');
    printWindow.document.write(`
      body {
        font-family: 'Courier New', monospace;
        margin: 0;
        padding: 20px;
        font-size: 12px;
      }
      .receipt {
        max-width: 300px;
        margin: 0 auto;
      }
      .text-center { text-align: center; }
      .border-t { border-top: 1px dashed #000; }
      .border-b { border-bottom: 1px dashed #000; }
      .py-2 { padding: 8px 0; }
      .mb-2 { margin-bottom: 8px; }
      .mb-4 { margin-bottom: 16px; }
      .flex { display: flex; }
      .justify-between { justify-content: space-between; }
      .text-sm { font-size: 11px; }
    `);
    printWindow.document.write('</style></head><body>');
    printWindow.document.write(printContent.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  const handleClose = () => {
    setShowReceipt(false);
    setCashReceived('');
    setPaymentMethod('cash');
    onClose();
  };

  if (showReceipt) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Pembayaran Berhasil</DialogTitle>
            <DialogDescription>
              Struk pembayaran telah dibuat
            </DialogDescription>
          </DialogHeader>

          <div ref={receiptRef}>
            <ReceiptPrint
              order={{
                ...order,
                paymentMethod,
                paidAt: new Date(),
                cashierName: currentUser?.name || '',
                ...(paymentMethod === 'cash' && {
                  cashReceived: cashReceivedNum,
                  change: change
                })
              }}
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={handlePrint}
            >
              <Printer className="w-4 h-4 mr-2" />
              Cetak Struk
            </Button>
            <Button onClick={handleClose} className="bg-orange-600 hover:bg-orange-700">
              Selesai
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Proses Pembayaran</DialogTitle>
          <DialogDescription>
            Pesanan #{order.orderNumber}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Pelanggan: {order.customerName}</p>
            <div className="space-y-1 mb-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span>{item.quantity}x {item.menuItem.name}</span>
                  <span>{formatPrice(item.menuItem.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span>Total</span>
              <span className="text-lg text-orange-600">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <Label>Metode Pembayaran</Label>
            <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex-1 cursor-pointer">Tunai</Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="transfer" id="transfer" />
                <Label htmlFor="transfer" className="flex-1 cursor-pointer">Transfer Bank</Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="qris" id="qris" />
                <Label htmlFor="qris" className="flex-1 cursor-pointer">QRIS</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Cash Input */}
          {paymentMethod === 'cash' && (
            <div>
              <Label htmlFor="cashReceived">Uang Diterima</Label>
              <Input
                id="cashReceived"
                type="number"
                placeholder="Masukkan jumlah uang"
                value={cashReceived}
                onChange={(e) => setCashReceived(e.target.value)}
              />
              {cashReceivedNum > 0 && (
                <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Total Bayar:</span>
                    <span className="text-sm">{formatPrice(order.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Uang Diterima:</span>
                    <span className="text-sm">{formatPrice(cashReceivedNum)}</span>
                  </div>
                  <div className="flex justify-between border-t pt-1">
                    <span>Kembalian:</span>
                    <span className={change >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {formatPrice(Math.max(0, change))}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isProcessing}>
            Batal
          </Button>
          <Button
            onClick={handlePayment}
            disabled={isProcessing || (paymentMethod === 'cash' && !cashReceived)}
            className="bg-green-600 hover:bg-green-700"
          >
            {isProcessing ? 'Memproses...' : 'Konfirmasi Pembayaran'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
