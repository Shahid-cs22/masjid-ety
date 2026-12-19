import React, { useState } from 'react';
import { Mail, KeyRound, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '../common/Modal';
import { sendGalleryOtp, verifyGalleryOtp, uploadGalleryItem } from '../../lib/api';
import { galleryCategories } from '../../data/gallery';
import { useLanguage } from '../../context/LanguageContext';

export default function GalleryUploadModal({ isOpen, onClose, onUploaded }) {
  const { language, t } = useLanguage();
  const [step, setStep] = useState('email'); // 'email' | 'otp' | 'upload' | 'done'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const [category, setCategory] = useState('community');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [titleEn, setTitleEn] = useState('');
  const [titleTa, setTitleTa] = useState('');
  const [captionEn, setCaptionEn] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  const resetAndClose = () => {
    setError('');
    setInfo('');
    if (step === 'done') {
      setStep('email');
      setOtp('');
      setTitleEn('');
      setTitleTa('');
      setCaptionEn('');
      setImageFile(null);
      setImageUrl('');
    }
    onClose();
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(language === 'ta' ? 'சரியான மின்னஞ்சலை உள்ளிடவும்' : 'Please enter a valid Gmail address');
      return;
    }

    setLoading(true);
    try {
      await sendGalleryOtp(email.trim());
      setInfo(language === 'ta' ? 'உங்கள் மின்னஞ்சலுக்கு 6-இலக்க OTP அனுப்பப்பட்டது.' : 'A 6-digit OTP has been sent to your Gmail.');
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (otp.trim().length < 6) {
      setError(language === 'ta' ? '6-இலக்க OTP எண்ணை உள்ளிடவும்' : 'Please enter the 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const data = await verifyGalleryOtp(email.trim(), otp.trim());
      setToken(data.token);
      setStep('upload');
    } catch (err) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setError('');
    if (!imageFile && !imageUrl.trim()) {
      setError(language === 'ta' ? 'புகைப்படத்தைத் தேர்ந்தெடுக்கவும் அல்லது URL உள்ளிடவும்' : 'Please select an image file or provide an image URL');
      return;
    }
    if (!titleEn.trim()) {
      setError(language === 'ta' ? 'தலைப்பு (ஆங்கிலம்) அவசியம்' : 'Photo title is required');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('year', year);
      formData.append('titleEn', titleEn.trim());
      formData.append('titleTa', titleTa.trim() || titleEn.trim());
      formData.append('captionEn', captionEn.trim());
      if (imageFile) {
        formData.append('image', imageFile);
      } else {
        formData.append('src', imageUrl.trim());
      }

      const res = await uploadGalleryItem(formData, token);
      if (onUploaded && res.item) {
        onUploaded(res.item);
      }
      setStep('done');
    } catch (err) {
      setError(err.message || 'Failed to upload photo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title={language === 'ta' ? 'புகைப்படம் பதிவேற்றம் (Gmail OTP)' : 'Upload Gallery Photo (Gmail OTP)'}
      size="md"
    >
      <div className="space-y-4">
        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{info}</span>
          </div>
        )}

        {step === 'email' && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <p className="text-xs sm:text-sm text-slate-600">
              {language === 'ta'
                ? 'புகைப்படத் தொகுப்பில் புதிய புகைப்படம் சேர்க்க உங்கள் Gmail முகவரிக்கு OTP அனுப்பி சரிபார்க்கவும்.'
                : 'Verify your identity via Gmail OTP before adding a photo to the Masjid Gallery.'}
            </p>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'Gmail முகவரி *' : 'Gmail Address *'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
            >
              {loading
                ? (language === 'ta' ? 'OTP அனுப்புகிறது...' : 'Sending OTP...')
                : (language === 'ta' ? 'OTP அனுப்புக' : 'Send Gmail OTP')}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? '6-இலக்க OTP *' : 'Enter 6-Digit OTP *'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('email')}
                className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-sm font-semibold hover:bg-gray-50"
              >
                {language === 'ta' ? 'பின்செல்' : 'Back'}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
              >
                {loading
                  ? (language === 'ta' ? 'சரிபார்க்கிறது...' : 'Verifying...')
                  : (language === 'ta' ? 'OTP சரிபார்க்க' : 'Verify OTP')}
              </button>
            </div>
          </form>
        )}

        {step === 'upload' && (
          <form onSubmit={handleUpload} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {language === 'ta' ? 'வகை' : 'Category'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                >
                  {galleryCategories.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id}>{t(c.label)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {language === 'ta' ? 'ஆண்டு' : 'Year'}
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'தலைப்பு (English) *' : 'Title (English) *'}
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g., Friday Community Gathering"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'தலைப்பு (தமிழ்)' : 'Title (Tamil - optional)'}
              </label>
              <input
                type="text"
                value={titleTa}
                onChange={(e) => setTitleTa(e.target.value)}
                placeholder="எ.கா: ஜும்மா சகோதரத்துவ சந்திப்பு"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'விளக்கம்' : 'Caption (optional)'}
              </label>
              <input
                type="text"
                value={captionEn}
                onChange={(e) => setCaptionEn(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'புகைப்படக் கோப்பு *' : 'Select Photo File *'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-masjid-gold/20 file:text-masjid-green file:font-semibold hover:file:bg-masjid-gold/30"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              <span>{loading ? 'Uploading...' : (language === 'ta' ? 'புகைப்படத்தைச் சேர்' : 'Upload to Gallery')}</span>
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-lg text-masjid-green">
              {language === 'ta' ? 'புகைப்படம் சேர்க்கப்பட்டது!' : 'Photo Added to Gallery!'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              {language === 'ta'
                ? 'உங்கள் புகைப்படம் வெற்றிகரமாக பதிவேற்றப்பட்டது.'
                : 'Your photo has been verified and saved to the Masjid gallery.'}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2 rounded-lg bg-masjid-green text-white font-bold text-sm"
            >
              {language === 'ta' ? 'மூடு' : 'Done'}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
