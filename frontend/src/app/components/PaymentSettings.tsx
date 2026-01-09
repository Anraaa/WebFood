import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Save, Upload, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export const PaymentSettings: React.FC = () => {
  const { paymentSettings, updatePaymentSettings } = useApp();
  const [settings, setSettings] = useState(paymentSettings);
  const [qrisImage, setQrisImage] = useState<File | null>(null);
  const [showAccountNumbers, setShowAccountNumbers] = useState(false);

  const handleToggle = (method: 'qris' | 'bca' | 'bri' | 'bni' | 'mandiri') => {
    setSettings({
      ...settings,
      [method]: {
        ...settings[method],
        enabled: !settings[method].enabled
      }
    });
  };

  const handleAccountChange = (
    bank: 'bca' | 'bri' | 'bni' | 'mandiri',
    field: 'accountNumber' | 'accountName',
    value: string
  ) => {
    setSettings({
      ...settings,
      [bank]: {
        ...settings[bank],
        [field]: value
      }
    });
  };

  const handleQRISImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Hanya file gambar yang diperbolehkan');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Ukuran file maksimal 5MB');
        return;
      }
      
      setQrisImage(file);
      const imageUrl = URL.createObjectURL(file);
      setSettings({
        ...settings,
        qris: {
          ...settings.qris,
          qrImageUrl: imageUrl
        }
      });
      toast.success('Gambar QRIS berhasil diunggah');
    }
  };

  const handleSave = () => {
    // Validation
    if (settings.qris.enabled && !settings.qris.qrImageUrl) {
      toast.error('Mohon upload gambar QRIS');
      return;
    }

    const enabledBanks = ['bca', 'bri', 'bni', 'mandiri'].filter(
      bank => settings[bank as 'bca' | 'bri' | 'bni' | 'mandiri'].enabled
    );

    for (const bank of enabledBanks) {
      const bankSettings = settings[bank as 'bca' | 'bri' | 'bni' | 'mandiri'];
      if (!bankSettings.accountNumber || !bankSettings.accountName) {
        toast.error(`Mohon lengkapi informasi rekening ${bank.toUpperCase()}`);
        return;
      }
    }

    updatePaymentSettings(settings);
    toast.success('Pengaturan pembayaran berhasil disimpan');
  };

  const banks = [
    { key: 'bca', name: 'BCA', logo: '🏦' },
    { key: 'bri', name: 'BRI', logo: '🏦' },
    { key: 'bni', name: 'BNI', logo: '🏦' },
    { key: 'mandiri', name: 'Mandiri', logo: '🏦' }
  ] as const;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <CreditCard className="w-8 h-8 text-orange-600" />
          <h1>Pengaturan Metode Pembayaran</h1>
        </div>
        <p className="text-gray-600">
          Kelola metode pembayaran yang tersedia untuk pelanggan
        </p>
      </div>

      <div className="space-y-6">
        {/* QRIS Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📱</span>
              <div>
                <h2>QRIS</h2>
                <p className="text-sm text-gray-600">Pembayaran dengan scan QR Code</p>
              </div>
            </div>
            <button
              onClick={() => handleToggle('qris')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.qris.enabled ? 'bg-orange-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.qris.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {settings.qris.enabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  Upload Gambar QRIS <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4 items-start">
                  <div className="flex-1">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-500">
                        {qrisImage ? qrisImage.name : 'Klik untuk upload gambar QRIS'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleQRISImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  
                  {settings.qris.qrImageUrl && (
                    <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={settings.qris.qrImageUrl}
                        alt="QRIS Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Format: JPG, PNG. Ukuran maksimal: 5MB
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Bank Transfer Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏦</span>
              <div>
                <h2>Transfer Bank</h2>
                <p className="text-sm text-gray-600">Pembayaran via transfer bank</p>
              </div>
            </div>
            <button
              onClick={() => setShowAccountNumbers(!showAccountNumbers)}
              className="text-gray-600 hover:text-orange-600 transition-colors"
            >
              {showAccountNumbers ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="space-y-6">
            {banks.map((bank, index) => (
              <motion.div
                key={bank.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b last:border-b-0 pb-6 last:pb-0"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{bank.logo}</span>
                    <div>
                      <h3>{bank.name}</h3>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle(bank.key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings[bank.key].enabled ? 'bg-orange-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings[bank.key].enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {settings[bank.key].enabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        Nomor Rekening <span className="text-red-500">*</span>
                      </label>
                      <input
                        type={showAccountNumbers ? 'text' : 'password'}
                        value={settings[bank.key].accountNumber}
                        onChange={(e) => handleAccountChange(bank.key, 'accountNumber', e.target.value)}
                        placeholder="Masukkan nomor rekening"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        Atas Nama <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={settings[bank.key].accountName}
                        onChange={(e) => handleAccountChange(bank.key, 'accountName', e.target.value)}
                        placeholder="Nama pemilik rekening"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Cash Payment Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">💵</span>
            <div>
              <h3 className="mb-2">Pembayaran Tunai</h3>
              <p className="text-sm text-gray-600">
                Pembayaran tunai selalu tersedia dan akan diproses langsung oleh kasir. 
                Tidak perlu pengaturan tambahan.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setSettings(paymentSettings)}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </div>
  );
};
