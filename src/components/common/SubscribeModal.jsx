import React, { useEffect, useState } from 'react';
import { BellRing, Mail, KeyRound, CheckCircle2, AlertCircle, Lock } from 'lucide-react';
import Modal from './Modal';
import {
  sendSubscribeOtp,
  verifySubscribeOtp,
  loginSubscriber,
  forgotSubscriberPassword,
  resetSubscriberPassword
} from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

const STORAGE_KEY = 'masjid_ety_subscribe_prompted';

export function isUserSubscribed() {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEY) === 'subscribed';
}

export default function SubscribeModal({ isOpen, onOpen, onClose, promptReason = null, onSubscribed }) {
  const { language } = useLanguage();
  // mode: 'register' | 'login' | 'forgot'
  // step: 'form' | 'otp' | 'done'
  const [mode, setMode] = useState('register');
  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const alreadyPrompted = localStorage.getItem(STORAGE_KEY);
    if (alreadyPrompted) return;

    const timer = setTimeout(() => {
      onOpen();
    }, 4500);

    return () => clearTimeout(timer);
  }, [onOpen]);

  const markSubscribed = () => {
    localStorage.setItem(STORAGE_KEY, 'subscribed');
    window.dispatchEvent(new Event('subscription-updated'));
    if (onSubscribed) onSubscribed();
  };

  const handleClose = () => {
    if (localStorage.getItem(STORAGE_KEY) !== 'subscribed') {
      localStorage.setItem(STORAGE_KEY, 'dismissed');
    }
    setError('');
    setInfoMsg('');
    if (step === 'done') {
      setMode('register');
      setStep('form');
      setPassword('');
      setOtp('');
      setSuccessMsg('');
    }
    onClose();
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStep('form');
    setError('');
    setInfoMsg('');
    setOtp('');
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(language === 'ta' ? 'சரியான மின்னஞ்சலை உள்ளிடவும்' : 'Please enter a valid email address');
      return;
    }
    if (mode === 'register' && password.length < 4) {
      setError(language === 'ta' ? 'குறைந்தது 4 எழுத்துகள் கொண்ட கடவுச்சொல்லை உள்ளிடவும்' : 'Password must be at least 4 characters');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'forgot') {
        await forgotSubscriberPassword(email.trim());
      } else {
        await sendSubscribeOtp(email.trim());
      }
      setInfoMsg(
        language === 'ta'
          ? 'உங்கள் மின்னஞ்சலுக்கு 6-இலக்க OTP அனுப்பப்பட்டது.'
          : 'A 6-digit verification OTP has been sent to your email.'
      );
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    if (otp.trim().length < 6) {
      setError(language === 'ta' ? '6-இலக்க OTP எண்ணை உள்ளிடவும்' : 'Please enter the 6-digit OTP');
      return;
    }
    if (mode === 'forgot' && password.length < 4) {
      setError(language === 'ta' ? 'புதிய கடவுச்சொல் குறைந்தது 4 எழுத்துகள் இருக்க வேண்டும்' : 'New password must be at least 4 characters');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'forgot') {
        await resetSubscriberPassword({
          email: email.trim(),
          otp: otp.trim(),
          newPassword: password
        });
        markSubscribed();
        setSuccessMsg(
          language === 'ta'
            ? 'கடவுச்சொல் மாற்றப்பட்டது! புகைப்படத் தொகுப்பு திறக்கப்பட்டது.'
            : 'Password reset! Gallery is now unlocked.'
        );
      } else {
        const res = await verifySubscribeOtp({
          name: name.trim(),
          email: email.trim(),
          password,
          otp: otp.trim(),
          language
        });
        markSubscribed();
        setSuccessMsg(
          res.alreadySubscribed
            ? (language === 'ta' ? 'நீங்கள் ஏற்கனவே சந்தாதாரராக உள்ளீர்கள்! புகைப்படத் தொகுப்பு திறக்கப்பட்டது.' : 'Already subscribed! Gallery is now unlocked.')
            : (language === 'ta' ? 'வெற்றிகரமாக பதிவு செய்யப்பட்டது! ஜஸாக்கல்லாஹு கைரன்.' : 'Subscribed successfully! JazakAllahu Khairan.')
        );
      }
      setStep('done');
    } catch (err) {
      setError(err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    setLoading(true);
    try {
      await loginSubscriber(email.trim(), password);
      markSubscribed();
      setSuccessMsg(
        language === 'ta'
          ? 'உள்நுழைவு வெற்றி! புகைப்படத் தொகுப்பு திறக்கப்பட்டது.'
          : 'Signed in! Gallery is now unlocked.'
      );
      setStep('done');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const isGalleryPrompt = promptReason === 'gallery';

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        mode === 'forgot'
          ? (language === 'ta' ? 'கடவுச்சொல்லை மீட்டமைக்கவும்' : 'Reset Password')
          : mode === 'login'
            ? (language === 'ta' ? 'சந்தாதாரர் உள்நுழைவு' : 'Subscriber Sign In')
            : isGalleryPrompt
              ? (language === 'ta' ? 'புகைப்படத் தொகுப்பைத் திறக்க இணையுங்கள்' : 'Subscribe to Unlock Gallery')
              : (language === 'ta' ? 'வலைத்தள அறிவிப்புகளுக்கு இணையுங்கள்' : 'Subscribe to Masjid Updates')
      }
      size="sm"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-masjid-cream border border-masjid-gold/30">
          <span className="p-2.5 rounded-full bg-masjid-green text-masjid-gold-light shrink-0">
            {isGalleryPrompt ? <Lock className="w-5 h-5" /> : <BellRing className="w-5 h-5" />}
          </span>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {mode === 'forgot'
              ? (language === 'ta'
                  ? 'உங்கள் மின்னஞ்சலுக்கு OTP அனுப்பி புதிய கடவுச்சொல்லை அமைக்கவும்.'
                  : 'Enter your subscribed email to receive a 6-digit OTP and set a new password.')
              : mode === 'login'
                ? (language === 'ta'
                    ? 'நீங்கள் ஏற்கனவே பதிவு செய்திருந்தால் உங்கள் மின்னஞ்சல் மற்றும் கடவுச்சொல் மூலம் உள்நுழையவும்.'
                    : 'Already subscribed? Sign in with your email and password to unlock the Gallery.')
                : isGalleryPrompt
                  ? (language === 'ta'
                      ? 'புகைப்படத் தொகுப்பைக் காண உங்கள் மின்னஞ்சலை OTP மூலம் உறுதிசெய்து பதிவு செய்யுங்கள்.'
                      : 'Verify your email with OTP to subscribe and unlock the Masjid Photo Gallery.')
                  : (language === 'ta'
                      ? 'ஜமாஅத் முக்கிய அறிவிப்புகளைப் பெற OTP மூலம் உறுதிசெய்து பதிவு செய்யுங்கள்.'
                      : 'Verify your email via OTP to receive official Eathamozhi Masjid announcements.')}
          </p>
        </div>

        {/* Mode Tabs (Subscribe vs Already Subscribed) */}
        {step === 'form' && mode !== 'forgot' && (
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-gray-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`py-1.5 rounded-md transition-colors ${
                mode === 'register' ? 'bg-white text-masjid-green shadow-sm' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'புதிய பதிவு' : 'New Subscribe'}
            </button>
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-1.5 rounded-md transition-colors ${
                mode === 'login' ? 'bg-white text-masjid-green shadow-sm' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'ஏற்கனவே இணைந்தவர்' : 'Already Subscribed'}
            </button>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {infoMsg && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-sm font-semibold text-masjid-green">{successMsg}</p>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 rounded-lg bg-masjid-green text-white font-bold text-sm"
            >
              {language === 'ta' ? 'தொடரவும்' : 'Continue'}
            </button>
          </div>
        )}

        {step === 'form' && mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-3">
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
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">
                  {language === 'ta' ? 'கடவுச்சொல் *' : 'Password *'}
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-xs font-semibold text-masjid-green hover:underline"
                >
                  {language === 'ta' ? 'கடவுச்சொல் மறந்துவிட்டதா?' : 'Forgot password?'}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-60"
            >
              {loading
                ? (language === 'ta' ? 'உள்நுழைகிறது...' : 'Signing in...')
                : (language === 'ta' ? 'உள்நுழைந்து திறக்கவும்' : 'Sign In & Unlock')}
            </button>
          </form>
        )}

        {step === 'form' && (mode === 'register' || mode === 'forgot') && (
          <form onSubmit={handleSendOtp} className="space-y-3">
            {mode === 'register' && (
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
            )}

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

            {mode === 'register' && (
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {language === 'ta' ? 'கடவுச்சொல் உருவாக்கவும் *' : 'Create Password *'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 4 characters"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-1">
              {mode === 'forgot' ? (
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-xs sm:text-sm font-semibold hover:bg-gray-50"
                >
                  {language === 'ta' ? 'பின்செல்' : 'Back'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-xs sm:text-sm font-semibold hover:bg-gray-50"
                >
                  {language === 'ta' ? 'பிறகு' : 'Maybe Later'}
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-60"
              >
                {loading
                  ? (language === 'ta' ? 'OTP அனுப்புகிறது...' : 'Sending OTP...')
                  : (language === 'ta' ? 'OTP அனுப்புக' : 'Send OTP')}
              </button>
            </div>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? '6-இலக்க OTP எண் *' : 'Enter 6-Digit OTP *'}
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

            {mode === 'forgot' && (
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {language === 'ta' ? 'புதிய கடவுச்சொல் *' : 'New Password *'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 4 characters"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep('form');
                  setError('');
                  setInfoMsg('');
                }}
                className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-xs sm:text-sm font-semibold hover:bg-gray-50"
              >
                {language === 'ta' ? 'பின்செல்' : 'Back'}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-60"
              >
                {loading
                  ? (language === 'ta' ? 'சரிபார்க்கிறது...' : 'Verifying...')
                  : mode === 'forgot'
                    ? (language === 'ta' ? 'கடவுச்சொல்லை மாற்று' : 'Reset Password')
                    : (language === 'ta' ? 'சரிபார்த்து இணையுங்கள்' : 'Verify & Subscribe')}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
