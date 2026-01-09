import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Menu as MenuIcon, X, Utensils, Clock, Star, Award, ChevronRight, Phone, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EnhancedHomePageProps {
  onNavigate: (page: string) => void;
}

export const EnhancedHomePage: React.FC<EnhancedHomePageProps> = ({ onNavigate }) => {
  const { menuItems } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', onClick: () => onNavigate('about') },
    { label: 'Menu', onClick: () => onNavigate('menu') },
    { label: 'Location', onClick: () => onNavigate('location') },
    { label: 'Contact', onClick: () => onNavigate('contact') },
  ];

  // Carousel settings
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: true
  };

  // Hero images
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1630886958715-c527cfcf847b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2OTAwNTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Selamat Datang di Warung Makan EL',
      subtitle: 'Cita Rasa Nusantara yang Autentik'
    },
    {
      image: 'https://images.unsplash.com/photo-1647093953000-9065ed6f85ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNpJTIwZ29yZW5nJTIwZnJpZWQlMjByaWNlfGVufDF8fHx8MTc2NjkzMTEyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Menu Favorit Pilihan',
      subtitle: 'Nasi Goreng Special & Banyak Lagi'
    },
    {
      image: 'https://images.unsplash.com/photo-1545247181-516773cae754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5kYW5nJTIwYmVlZiUyMGN1cnJ5fGVufDF8fHx8MTc2NjkzMTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Rendang Legendaris',
      subtitle: 'Kelezatan yang Tak Terlupakan'
    }
  ];

  // Get favorite menu items
  const favoriteMenus = menuItems.filter(item => item.isFavorite);

  return (
    <div className="min-h-screen bg-white" id="home">
      {/* Navbar */}
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <Utensils className="w-8 h-8 text-orange-600" />
              <span className="text-2xl text-gray-800">Warung Makan EL</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={link.onClick || (() => scrollToSection(link.id || 'home'))}
                  className="text-gray-700 hover:text-orange-600 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => onNavigate('login')}
                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-t"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={link.onClick || (() => scrollToSection(link.id || 'home'))}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 rounded-lg"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => onNavigate('login')}
                className="block w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
              >
                Login
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Hero Carousel */}
      <section className="relative">
        <Slider {...carouselSettings}>
          {heroSlides.map((slide, index) => (
            <div key={index} className="relative h-[600px]">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black/50" />
              </div>
              
              <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center"
                >
                  <h1 className="text-5xl md:text-6xl mb-4">{slide.title}</h1>
                  <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                  <button
                    onClick={() => onNavigate('menu')}
                    className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all hover:scale-105"
                  >
                    Pesan Sekarang
                  </button>
                </motion.div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Favorite Menu Highlights */}
      {favoriteMenus.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="mb-4">Menu Favorit Kami</h2>
              <p className="text-gray-600">Hidangan terpopuler yang paling disukai pelanggan</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {favoriteMenus.slice(0, 4).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => onNavigate('menu')}
                >
                  <div className="relative h-48">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-orange-600 text-white px-3 py-1 rounded-full text-sm">
                      ⭐ Favorit
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-orange-600">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <button
                onClick={() => onNavigate('menu')}
                className="px-8 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                Lihat Semua Menu
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            Mengapa Memilih Kami?
          </motion.h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Utensils className="w-8 h-8" />, title: 'Menu Berkualitas', desc: 'Masakan Indonesia autentik dengan bahan pilihan' },
              { icon: <Clock className="w-8 h-8" />, title: 'Pelayanan Cepat', desc: 'Sistem pemesanan modern dan efisien' },
              { icon: <Star className="w-8 h-8" />, title: 'Harga Terjangkau', desc: 'Cita rasa premium dengan harga ramah kantong' },
              { icon: <Award className="w-8 h-8" />, title: 'Terpercaya', desc: 'Dipercaya ribuan pelanggan sejak 2020' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">Kunjungi Kami Sekarang!</h2>
            <p className="text-xl mb-8 opacity-90">
              Nikmati pengalaman kuliner terbaik di Warung Makan EL
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => onNavigate('location')}
                className="px-8 py-4 bg-white text-orange-600 rounded-lg hover:shadow-lg transition-shadow flex items-center gap-2"
              >
                <MapPin className="w-5 h-5" />
                Lokasi Kami
              </button>
              <a
                href="tel:+6281234567890"
                className="px-8 py-4 bg-orange-700 text-white rounded-lg hover:shadow-lg transition-shadow flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Hubungi Kami
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="w-6 h-6" />
                <span className="text-xl">Warung Makan EL</span>
              </div>
              <p className="text-gray-400">
                Cita rasa autentik Indonesia dengan pelayanan terbaik
              </p>
            </div>
            
            <div>
              <h3 className="mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => onNavigate('about')} className="block text-gray-400 hover:text-white">
                  Tentang Kami
                </button>
                <button onClick={() => onNavigate('menu')} className="block text-gray-400 hover:text-white">
                  Menu
                </button>
                <button onClick={() => onNavigate('location')} className="block text-gray-400 hover:text-white">
                  Lokasi
                </button>
                <button onClick={() => onNavigate('contact')} className="block text-gray-400 hover:text-white">
                  Kontak
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="mb-4">Kontak</h3>
              <div className="space-y-2 text-gray-400">
                <p>📍 Jl. Raya Kuliner No. 123</p>
                <p>📞 +62 812-3456-7890</p>
                <p>✉️ info@warungmakanEL.com</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>© 2024 Warung Makan EL. Semua Hak Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
