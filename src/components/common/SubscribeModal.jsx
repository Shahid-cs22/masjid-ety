import React, { useEffect, useState } from 'react';
import { BellRing, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from './Modal';
import { subscribeWebsite } from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

const STORAGE_KEY = 'masjid_ety_subscribe_prompted';

export default function SubscribeModal({ isOpen, onOpen, onClose }) {
  const { language } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const alreadyPrompted = localStorage.getItem(STORAGE_KEY);
    if (alreadyPrompted) return;

    const timer = setTimeout(() => {
      onOpen();
    }, 4500);

    return () => clearTimeout(timer);
  }, [onOpen]);

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, 'dismissed');
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(language === 'ta' ? 'சரியான மின்னஞ்சலை உள்ளிடவும்' : 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const res = await subscribeWebsite({
        name: name.trim(),
        email: email.trim(),
        language
      });
      localStorage.setItem(STORAGE_KEY, 'subscribed');
      setSuccessMsg(
        res.alreadySubscribed
          ? (language === 'ta' ? 'நீங்கள் ஏற்கனவே சந்தாதாரராக உள்ளீர்கள்!' : 'You are already subscribed to our updates!')
          : (language === 'ta' ? 'வெற்றிகரமாக பதிவு செய்யப்பட்டது! ஜஸாக்கல்லாஹு கைரன்.' : 'Subscribed successfully! JazakAllahu Khairan.')
      );
    } catch (err) {
      setError(err.message || 'Subscription failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={language === 'ta' ? 'வலைத்தள அறிவிப்புகளுக்கு இணையுங்கள்' : 'Subscribe to Masjid Updates'}
      size="sm"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-masjid-cream border border-masjid-gold/30">
          <span className="p-2.5 rounded-full bg-masjid-green text-masjid-gold-light shrink-0">
            <BellRing className="w-5 h-5" />
          </span>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {language === 'ta'
              ? 'ஜமாஅத் முக்கிய அறிவிப்புகள், ஜும்மா நேரங்கள் மற்றும் நிகழ்வுகளை உடனுக்குடன் பெற உங்கள் மின்னஞ்சலை பதிவு செய்யுங்கள்.'
              : 'Receive official Eathamozhi Masjid announcements, Jumu’ah updates, and community event alerts directly.'}
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg ? (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-sm font-semibold text-masjid-green">{successMsg}</p>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 rounded-lg bg-masjid-green text-white font-bold text-sm"
            >
              {language === 'ta' ? 'மூடு' : 'Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'உங்கள் பெயர் (விருப்பம்)' : 'Your Name (optional)'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === 'ta' ? 'எ.கா: முஹம்மது' : 'e.g., Mohamed'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'மின்னஞ்சல் முகவரி *' : 'Email Address *'}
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

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-xs sm:text-sm font-semibold hover:bg-gray-50"
              >
                {language === 'ta' ? 'பிறகு' : 'Maybe Later'}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-60"
              >
                {loading
                  ? (language === 'ta' ? 'சேமிக்கிறது...' : 'Subscribing...')
                  : (language === 'ta' ? 'இப்போதே இணையுங்கள்' : 'Subscribe Now')}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
