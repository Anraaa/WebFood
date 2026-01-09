import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MessageSquare, Send, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { toast } from 'sonner';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    // Simulasi pengiriman pesan (dalam produksi, ini akan mengirim ke backend)
    toast.success('Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telepon',
      value: '+62 812-3456-7890',
      description: 'Senin - Minggu, 08:00 - 21:00',
      action: 'tel:+6281234567890',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'WhatsApp',
      value: '+62 812-3456-7890',
      description: 'Fast response 24/7',
      action: 'https://wa.me/6281234567890',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'info@warungmakanEL.com',
      description: 'Respon dalam 1x24 jam',
      action: 'mailto:info@warungmakanEL.com',
      color: 'bg-red-100 text-red-600'
    }
  ];

  const socialMedia = [
    {
      icon: <Facebook className="w-6 h-6" />,
      name: 'Facebook',
      handle: '@WarungMakanEL',
      url: 'https://facebook.com/warungmakanEL',
      color: 'bg-blue-600'
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      name: 'Instagram',
      handle: '@warungmakan_EL',
      url: 'https://instagram.com/warungmakan_EL',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500'
    },
    {
      icon: <Twitter className="w-6 h-6" />,
      name: 'Twitter',
      handle: '@WarungMakanEL',
      url: 'https://twitter.com/WarungMakanEL',
      color: 'bg-sky-500'
    }
  ];

  const subjects = [
    'Pertanyaan Umum',
    'Reservasi',
    'Catering',
    'Kritik & Saran',
    'Kerjasama',
    'Lainnya'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <motion.section 
        className="py-20 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <MessageSquare className="w-16 h-16 mx-auto mb-4" />
          <h1 className="mb-6">Hubungi Kami</h1>
          <p className="text-xl opacity-90">
            Kami siap membantu Anda. Jangan ragu untuk menghubungi kami!
          </p>
        </div>
      </motion.section>

      {/* Contact Methods */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Cara Menghubungi Kami
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.action}
                target={method.action.startsWith('http') ? '_blank' : undefined}
                rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`w-12 h-12 ${method.color} rounded-full flex items-center justify-center mb-4`}>
                  {method.icon}
                </div>
                <h3 className="mb-2">{method.title}</h3>
                <p className="text-gray-900 mb-1">{method.value}</p>
                <p className="text-sm text-gray-500">{method.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="mb-6">Kirim Pesan</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm mb-2 text-gray-700">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="+62 812-3456-7890"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm mb-2 text-gray-700">
                    Subjek
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Pilih subjek</option>
                    {subjects.map((subject, index) => (
                      <option key={index} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                    Pesan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Kirim Pesan
                </button>
              </form>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Location Info */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-orange-600 mr-3" />
                  <h3>Alamat</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Jl. Raya Kuliner No. 123<br />
                  Jakarta Selatan, DKI Jakarta 12345<br />
                  Indonesia
                </p>
                <a
                  href="https://maps.google.com/?q=Jl.+Raya+Kuliner+No.+123+Jakarta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:text-orange-700 text-sm inline-flex items-center"
                >
                  Lihat di Google Maps →
                </a>
              </div>

              {/* Hours Info */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-orange-600 mr-3" />
                  <h3>Jam Operasional</h3>
                </div>
                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span>08:00 - 21:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu - Minggu</span>
                    <span>07:00 - 22:00</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="mb-4">Ikuti Kami</h3>
                <div className="space-y-3">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center text-white mr-3`}>
                        {social.icon}
                      </div>
                      <div>
                        <div className="text-sm">{social.name}</div>
                        <div className="text-xs text-gray-500">{social.handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-8"
          >
            <h2 className="mb-4">Punya Pertanyaan?</h2>
            <p className="text-lg mb-6 opacity-90">
              Cek FAQ kami untuk jawaban cepat atas pertanyaan yang sering diajukan
            </p>
            <button className="px-8 py-3 bg-white text-orange-600 rounded-lg hover:shadow-lg transition-shadow">
              Lihat FAQ
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
