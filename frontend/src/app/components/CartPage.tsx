import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, addOrder } = useApp();
  const [customerName, setCustomerName] = useState('');

  const totalAmount = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong!');
      return;
    }

    if (!customerName.trim()) {
      toast.error('Silakan masukkan nama Anda!');
      return;
    }

    // Buat pesanan
    addOrder({
      customerName: customerName.trim(),
      items: cart,
      totalAmount,
      status: 'pending'
    });

    clearCart();
    setCustomerName('');
    
    toast.success('Pesanan berhasil dibuat!', {
      description: 'Silakan lakukan pembayaran di kasir'
    });

    // Kembali ke menu setelah 2 detik
    setTimeout(() => {
      onNavigate('menu');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Button
              variant="ghost"
              onClick={() => onNavigate('menu')}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali ke Menu
            </Button>
          </div>
        </header>

        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center">
            <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-700 mb-2">Keranjang Kosong</h2>
            <p className="text-gray-500 mb-6">Belum ada menu yang ditambahkan</p>
            <Button
              onClick={() => onNavigate('menu')}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Lihat Menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('menu')}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Kembali ke Menu
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-6">Keranjang Belanja</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.menuItem.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={item.menuItem.imageUrl}
                      alt={item.menuItem.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="mb-1">{item.menuItem.name}</h3>
                      <p className="text-orange-600 mb-3">
                        {formatPrice(item.menuItem.price)}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateCartQuantity(item.menuItem.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="px-4">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateCartQuantity(item.menuItem.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="ml-auto text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => removeFromCart(item.menuItem.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-500 text-sm">Subtotal</p>
                      <p className="text-lg">
                        {formatPrice(item.menuItem.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customerName">Nama Pelanggan</Label>
                  <Input
                    id="customerName"
                    placeholder="Masukkan nama Anda"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Jumlah Item</span>
                    <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span>Total</span>
                    <span className="text-orange-600">{formatPrice(totalAmount)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2">
                <Button
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  size="lg"
                  onClick={() => onNavigate('checkout')}
                  disabled={!customerName.trim()}
                >
                  Lanjut ke Pembayaran
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onNavigate('menu')}
                >
                  Tambah Menu Lain
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};