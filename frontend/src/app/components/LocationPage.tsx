import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';

export const LocationPage: React.FC = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const operationalHours = [
    { day: 'Senin - Jumat', hours: '08:00 - 21:00' },
    { day: 'Sabtu - Minggu', hours: '07:00 - 22:00' },
    { day: 'Hari Libur Nasional', hours: '07:00 - 22:00' }
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telepon',
      value: '+62 812-3456-7890',
      action: 'tel:+6281234567890'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'info@warungmakanEL.com',
      action: 'mailto:info@warungmakanEL.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Alamat',
      value: 'Jl. Raya Kuliner No. 123, Jakarta Selatan, DKI Jakarta 12345',
      action: null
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
          <MapPin className="w-16 h-16 mx-auto mb-4" />
          <h1 className="mb-6">Lokasi Kami</h1>
          <p className="text-xl opacity-90">
            Temukan kami di lokasi yang mudah dijangkau
          </p>
        </div>
      </motion.section>

      {/* Map and Address Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Map */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden h-[400px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2167475267873!2d106.82493931476889!3d-6.236704995469583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Warung Makan EL Location"
              />
            </motion.div>

            {/* Address Info Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="mb-6">Informasi Lokasi</h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mr-4 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{info.title}</p>
                      {info.action ? (
                        <a 
                          href={info.action}
                          className="text-gray-900 hover:text-orange-600 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-900">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="pt-6 border-t">
                  <a
                    href="https://maps.google.com/?q=Jl.+Raya+Kuliner+No.+123+Jakarta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-shadow"
                  >
                    <Navigation className="w-5 h-5 mr-2" />
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operational Hours */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="flex items-center justify-center mb-8">
              <Clock className="w-12 h-12 text-orange-600 mr-4" />
              <h2>Jam Operasional</h2>
            </div>

            <div className="space-y-4">
              {operationalHours.map((schedule, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-700">{schedule.day}</span>
                  <span className="text-orange-600">{schedule.hours}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800 text-center">
                💡 <strong>Catatan:</strong> Kami tutup pada hari raya besar. Silakan hubungi kami untuk informasi lebih lanjut.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to Get Here */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="mb-8">Cara Menuju Lokasi Kami</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-4xl mb-4">🚗</div>
                <h3 className="mb-2">Kendaraan Pribadi</h3>
                <p className="text-gray-600 text-sm">
                  Parkir luas tersedia di area depan dan samping restoran
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-4xl mb-4">🚌</div>
                <h3 className="mb-2">Transportasi Umum</h3>
                <p className="text-gray-600 text-sm">
                  Akses mudah dari halte Transjakarta terdekat (5 menit jalan kaki)
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-4xl mb-4">🏍️</div>
                <h3 className="mb-2">Ojek Online</h3>
                <p className="text-gray-600 text-sm">
                  Tersedia titik antar khusus untuk ojek online di depan restoran
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6">Kunjungi Kami Sekarang!</h2>
            <p className="text-xl mb-8 opacity-90">
              Kami tunggu kedatangan Anda untuk menikmati hidangan lezat kami
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+6281234567890"
                className="px-8 py-4 bg-white text-orange-600 rounded-lg hover:shadow-lg transition-shadow"
              >
                📞 Hubungi Kami
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-green-600 text-white rounded-lg hover:shadow-lg transition-shadow"
              >
                💬 Chat WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
