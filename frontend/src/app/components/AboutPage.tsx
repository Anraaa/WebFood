import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Target, Users } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const values = [
    {
      icon: <Award className="w-12 h-12" />,
      title: "Kualitas Terjamin",
      description: "Kami menggunakan bahan-bahan segar dan berkualitas tinggi untuk setiap hidangan"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Dibuat dengan Cinta",
      description: "Setiap menu diolah dengan penuh perhatian dan cinta untuk kepuasan Anda"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Pelayanan Terbaik",
      description: "Kepuasan pelanggan adalah prioritas utama kami"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Tim Profesional",
      description: "Didukung oleh tim koki dan pelayan yang berpengalaman"
    }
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
          <h1 className="mb-6">Tentang Warung Makan EL</h1>
          <p className="text-xl opacity-90">
            Menghadirkan cita rasa autentik Indonesia dengan sentuhan modern
          </p>
        </div>
      </motion.section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
          >
            <h2 className="mb-6 text-center">Cerita Kami</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Warung Makan EL didirikan pada tahun 2020 dengan misi sederhana namun mulia: 
                menghadirkan makanan Indonesia yang lezat, berkualitas, dan terjangkau untuk semua kalangan.
              </p>
              <p>
                Berawal dari sebuah warung kecil dengan menu terbatas, kini kami telah berkembang 
                menjadi destinasi kuliner favorit dengan berbagai pilihan hidangan nusantara yang 
                menggugah selera.
              </p>
              <p>
                Setiap hidangan kami dibuat dengan resep turun-temurun yang telah disempurnakan, 
                menggunakan bahan-bahan pilihan yang segar setiap harinya. Kami percaya bahwa 
                makanan yang baik dimulai dari bahan yang baik.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-orange-600" />
                </div>
                <h3>Visi Kami</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Menjadi warung makan terdepan yang dikenal dengan kualitas, 
                cita rasa, dan pelayanan terbaik di Indonesia, serta melestarikan 
                kekayaan kuliner nusantara untuk generasi mendatang.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <Heart className="w-6 h-6 text-orange-600" />
                </div>
                <h3>Misi Kami</h3>
              </div>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>✓ Menyajikan makanan berkualitas tinggi dengan harga terjangkau</li>
                <li>✓ Memberikan pelayanan terbaik kepada setiap pelanggan</li>
                <li>✓ Menjaga kebersihan dan higienitas dalam setiap proses</li>
                <li>✓ Berinovasi dengan menu baru tanpa melupakan cita rasa tradisional</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Nilai-Nilai Kami
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full mb-4">
                  {value.icon}
                </div>
                <h3 className="mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6">Komitmen Kami</h2>
            <p className="text-xl mb-8 opacity-90">
              Kami berkomitmen untuk terus memberikan yang terbaik bagi Anda. 
              Kepuasan Anda adalah kebanggaan kami.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl mb-2">🌟</div>
                <div className="text-2xl mb-1">5+</div>
                <div className="opacity-90">Tahun Pengalaman</div>
              </div>
              <div>
                <div className="text-4xl mb-2">😊</div>
                <div className="text-2xl mb-1">10,000+</div>
                <div className="opacity-90">Pelanggan Puas</div>
              </div>
              <div>
                <div className="text-4xl mb-2">🍽️</div>
                <div className="text-2xl mb-1">50+</div>
                <div className="opacity-90">Menu Pilihan</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
