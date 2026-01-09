import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart, CreditCard, Smartphone, Building2, Banknote, MapPin, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { OrderType, PaymentMethod } from '../types';

interface CheckoutPageProps {
  onBack: () => void;
  onComplete: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack, onComplete }) => {
  const { cart, clearCart, addOrder, paymentSettings } = useApp();
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | ''>('');
  const [selectedBank, setSelectedBank] = useState<'bca' | 'bri' | 'bni' | 'mandiri' | ''>('');
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [showQRIS, setShowQRIS] = useState(false);
  const [showBankTransfer, setShowBankTransfer] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);

  const handlePaymentMethodChange = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setShowQRIS(method === 'qris');
    setShowBankTransfer(['bca', 'bri', 'bni', 'mandiri'].includes(method));
    
    if (['bca', 'bri', 'bni', 'mandiri'].includes(method)) {
      setSelectedBank(method as 'bca' | 'bri' | 'bni' | 'mandiri');
    } else {
      setSelectedBank('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Hanya file gambar yang diperbolehkan');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Ukuran file maksimal 5MB');
        return;
      }
      setPaymentProof(file);
      toast.success('Bukti transfer berhasil diunggah');
    }
  };

  const handleSubmitOrder = () => {
    // Validation
    if (!customerName.trim()) {
      toast.error('Mohon masukkan nama Anda');
      return;
    }

    if (orderType === 'dine-in' && !tableNumber.trim()) {
      toast.error('Mohon masukkan nomor meja');
      return;
    }

    if (!paymentMethod) {
      toast.error('Mohon pilih metode pembayaran');
      return;
    }

    if (showBankTransfer && !paymentProof && paymentMethod !== 'cash') {
      toast.warning('Silakan upload bukti transfer setelah melakukan pembayaran');
    }

    // Create order
    const newOrder = {
      customerName: customerName.trim(),
      items: cart,
      totalAmount,
      status: 'pending' as const,
      orderType,
      tableNumber: orderType === 'dine-in' ? tableNumber.trim() : undefined,
      paymentMethod: paymentMethod === 'cash' ? 'cash' : paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? undefined : 'waiting' as const,
      paymentProof: paymentProof ? URL.createObjectURL(paymentProof) : undefined
    };

    addOrder(newOrder);
    clearCart();

    if (paymentMethod === 'cash') {
      toast.success('Pesanan berhasil dibuat! Silakan lakukan pembayaran di kasir.');
    } else if (paymentMethod === 'qris') {
      toast.success('Pesanan berhasil dibuat! Silakan scan QRIS dan konfirmasi pembayaran di kasir.');
    } else {
      toast.success('Pesanan berhasil dibuat! Kami akan mengkonfirmasi pembayaran Anda segera.');
    }

    onComplete();
  };

  const bankOptions = [
    { value: 'bca', label: 'BCA', logo: '🏦', enabled: paymentSettings.bca.enabled },
    { value: 'bri', label: 'BRI', logo: '🏦', enabled: paymentSettings.bri.enabled },
    { value: 'bni', label: 'BNI', logo: '🏦', enabled: paymentSettings.bni.enabled },
    { value: 'mandiri', label: 'Mandiri', logo: '🏦', enabled: paymentSettings.mandiri.enabled }
  ];

  const selectedBankDetails = selectedBank ? paymentSettings[selectedBank] : null;

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1>Checkout</h1>
              <p className="text-sm text-gray-600">Lengkapi informasi pesanan Anda</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <User className="w-6 h-6 text-orange-600" />
                <h2>Informasi Pelanggan</h2>
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  Nama <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </motion.div>

            {/* Order Type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-orange-600" />
                <h2>Jenis Pesanan</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <button
                  onClick={() => setOrderType('dine-in')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    orderType === 'dine-in'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="text-3xl mb-2">🍽️</div>
                  <div className="text-lg">Dine In</div>
                  <div className="text-sm text-gray-600">Makan di tempat</div>
                </button>

                <button
                  onClick={() => setOrderType('takeaway')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    orderType === 'takeaway'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="text-3xl mb-2">🥡</div>
                  <div className="text-lg">Take Away</div>
                  <div className="text-sm text-gray-600">Dibawa pulang</div>
                </button>
              </div>

              {orderType === 'dine-in' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="block text-sm mb-2 text-gray-700">
                    Nomor Meja <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="Contoh: 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-6 h-6 text-orange-600" />
                <h2>Metode Pembayaran</h2>
              </div>

              <div className="space-y-3">
                {/* Cash */}
                <button
                  onClick={() => handlePaymentMethodChange('cash')}
                  className={`w-full p-4 border-2 rounded-lg transition-all flex items-center gap-4 ${
                    paymentMethod === 'cash'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <Banknote className="w-6 h-6 text-orange-600" />
                  <div className="flex-1 text-left">
                    <div>💵 Tunai</div>
                    <div className="text-sm text-gray-600">Bayar di kasir</div>
                  </div>
                </button>

                {/* QRIS */}
                {paymentSettings.qris.enabled && (
                  <button
                    onClick={() => handlePaymentMethodChange('qris')}
                    className={`w-full p-4 border-2 rounded-lg transition-all flex items-center gap-4 ${
                      paymentMethod === 'qris'
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <Smartphone className="w-6 h-6 text-orange-600" />
                    <div className="flex-1 text-left">
                      <div>📱 QRIS</div>
                      <div className="text-sm text-gray-600">Scan QR Code</div>
                    </div>
                  </button>
                )}

                {/* Bank Transfer */}
                {bankOptions.filter(bank => bank.enabled).length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 px-2">
                      <Building2 className="w-4 h-4" />
                      <span>Transfer Bank</span>
                    </div>
                    
                    {bankOptions.filter(bank => bank.enabled).map((bank) => (
                      <button
                        key={bank.value}
                        onClick={() => handlePaymentMethodChange(bank.value as PaymentMethod)}
                        className={`w-full p-4 border-2 rounded-lg transition-all flex items-center gap-4 ${
                          paymentMethod === bank.value
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <span className="text-2xl">{bank.logo}</span>
                        <div className="flex-1 text-left">
                          <div>{bank.label}</div>
                          <div className="text-sm text-gray-600">Transfer ke rekening {bank.label}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* QRIS Modal */}
              {showQRIS && paymentSettings.qris.qrImageUrl && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-6 bg-orange-50 border-2 border-orange-200 rounded-lg"
                >
                  <h3 className="mb-4 text-center">Scan QRIS Code</h3>
                  <div className="bg-white p-4 rounded-lg">
                    <img
                      src={paymentSettings.qris.qrImageUrl}
                      alt="QRIS Code"
                      className="w-full max-w-xs mx-auto"
                    />
                  </div>
                  <p className="text-sm text-center text-gray-600 mt-4">
                    Total: <strong className="text-orange-600">Rp {totalAmount.toLocaleString('id-ID')}</strong>
                  </p>
                  <p className="text-xs text-center text-gray-500 mt-2">
                    Setelah scan, konfirmasi pembayaran di kasir
                  </p>
                </motion.div>
              )}

              {/* Bank Transfer Details */}
              {showBankTransfer && selectedBankDetails && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg space-y-4"
                >
                  <h3 className="text-center">Transfer ke Rekening {selectedBank?.toUpperCase()}</h3>
                  
                  <div className="bg-white p-4 rounded-lg space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Nomor Rekening</div>
                      <div className="text-xl">{selectedBankDetails.accountNumber}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Atas Nama</div>
                      <div>{selectedBankDetails.accountName}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Jumlah Transfer</div>
                      <div className="text-xl text-orange-600">
                        Rp {totalAmount.toLocaleString('id-ID')}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Upload Bukti Transfer (Opsional)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                    {paymentProof && (
                      <p className="text-sm text-green-600 mt-2">
                        ✓ {paymentProof.name}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 text-center">
                    Upload bukti transfer untuk mempercepat konfirmasi
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm p-6 sticky top-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <ShoppingCart className="w-6 h-6 text-orange-600" />
                <h2>Ringkasan Pesanan</h2>
              </div>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.menuItem.id} className="flex justify-between text-sm">
                    <span className="flex-1">
                      {item.menuItem.name} x{item.quantity}
                    </span>
                    <span className="text-gray-600">
                      Rp {(item.menuItem.price * item.quantity).toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between">
                  <span>Total</span>
                  <span className="text-orange-600">
                    Rp {totalAmount.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleSubmitOrder}
                disabled={!customerName || (orderType === 'dine-in' && !tableNumber) || !paymentMethod}
                className="w-full py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Konfirmasi Pesanan
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Dengan memesan, Anda menyetujui syarat & ketentuan kami
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
