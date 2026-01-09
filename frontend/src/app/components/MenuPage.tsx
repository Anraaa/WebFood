import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Home, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuPageProps {
  onNavigate: (page: string) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onNavigate }) => {
  const { menuItems, cart, addToCart, updateCartQuantity } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'makanan' | 'minuman'>('all');

  const filteredMenu = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const getCartQuantity = (menuItemId: string) => {
    const cartItem = cart.find(item => item.menuItem.id === menuItemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('home')}
              >
                <Home className="w-5 h-5 mr-2" />
                Beranda
              </Button>
              <h1 className="text-2xl">Menu Warung Makan EL</h1>
            </div>
            
            <Button
              onClick={() => onNavigate('cart')}
              className="relative bg-orange-600 hover:bg-orange-700"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Keranjang
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-4">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
            >
              Semua Menu
            </Button>
            <Button
              variant={selectedCategory === 'makanan' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('makanan')}
            >
              Makanan
            </Button>
            <Button
              variant={selectedCategory === 'minuman' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('minuman')}
            >
              Minuman
            </Button>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMenu.map((item) => {
            const quantity = getCartQuantity(item.id);
            
            return (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden bg-gray-200">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <Badge variant={item.category === 'makanan' ? 'default' : 'secondary'}>
                      {item.category}
                    </Badge>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xl text-orange-600">{formatPrice(item.price)}</p>
                </CardContent>
                <CardFooter>
                  {quantity === 0 ? (
                    <Button
                      className="w-full bg-orange-600 hover:bg-orange-700"
                      onClick={() => addToCart(item)}
                      disabled={!item.available}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah ke Keranjang
                    </Button>
                  ) : (
                    <div className="w-full flex items-center justify-between gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateCartQuantity(item.id, quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="px-4">{quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateCartQuantity(item.id, quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
