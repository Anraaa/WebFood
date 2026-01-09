import React from 'react';
import { Button } from './ui/button';
import { Utensils, Clock, Star, Users } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <div className="relative h-[600px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1630886958715-c527cfcf847b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2OTAwNTk2fDA&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <div className="flex items-center gap-3 mb-6">
            <Utensils className="w-16 h-16" />
          </div>
          <h1 className="text-6xl mb-4 text-center">Warung Makan EL</h1>
          <p className="text-xl mb-8 text-center max-w-2xl">
            Cita Rasa Nusantara yang Autentik, Pelayanan yang Ramah
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate('menu')}
            className="bg-orange-600 hover:bg-orange-700 px-8 py-6"
          >
            Pesan Sekarang
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12 text-gray-800">Mengapa Memilih Kami?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Utensils className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3">Menu Berkualitas</h3>
              <p className="text-gray-600">
                Masakan Indonesia autentik dengan bahan-bahan pilihan berkualitas tinggi
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3">Pelayanan Cepat</h3>
              <p className="text-gray-600">
                Sistem pemesanan modern untuk pelayanan yang lebih cepat dan efisien
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3">Harga Terjangkau</h3>
              <p className="text-gray-600">
                Cita rasa premium dengan harga yang ramah di kantong
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-orange-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Users className="w-12 h-12 text-orange-600 mx-auto mb-4" />
          <h2 className="text-4xl mb-6 text-gray-800">Tentang Warung Makan EL</h2>
          <p className="text-lg text-gray-700 mb-6">
            Warung Makan EL adalah warung makan tradisional yang menghadirkan kelezatan masakan 
            Nusantara dengan sentuhan modern. Kami berkomitmen untuk memberikan pengalaman 
            kuliner terbaik dengan pelayanan yang ramah dan suasana yang nyaman.
          </p>
          <p className="text-lg text-gray-700">
            Dengan sistem pemesanan digital, kami mempermudah proses pemesanan dan pembayaran 
            sehingga Anda dapat menikmati makanan favorit dengan lebih cepat dan praktis.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-gray-800">Siap Memesan?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Jelajahi menu lengkap kami dan pesan makanan favorit Anda sekarang juga!
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate('menu')}
            className="bg-orange-600 hover:bg-orange-700 px-8"
          >
            Lihat Menu
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Utensils className="w-6 h-6" />
            <span className="text-xl">Warung Makan EL</span>
          </div>
          <p className="text-gray-400">
            © 2024 Warung Makan EL. Semua Hak Dilindungi.
          </p>
          <div className="mt-4 flex gap-6 justify-center">
            <button className="text-gray-400 hover:text-white" onClick={() => onNavigate('login')}>
              Login Kasir/Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
