import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Megaphone,
  Image as ImageIcon,
  MessageSquare,
  Users,
  Trash2,
  PlusCircle,
  LogOut,
  AlertCircle,
  Upload,
  RefreshCw
} from 'lucide-react';
import {
  adminLogin,
  adminVerifyOtp,
  forgotAdminPassword,
  resetAdminPassword,
  fetchAdminDashboard,
  deleteAnnouncement,
  deleteGalleryItem,
  uploadGalleryItem,
  deleteAdminContact,
  deleteAdminSubscriber,
  resolveMediaUrl
} from '../lib/api';
import { galleryCategories } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import AddAnnouncementModal from '../components/announcements/AddAnnouncementModal';

const ADMIN_TOKEN_KEY = 'masjid_ety_admin_token';
const ADMIN_EMAIL_KEY = 'masjid_ety_admin_email';

export default function AdminDashboardPage() {
  const { t } = useLanguage();
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) || '');
  const [adminEmail, setAdminEmail] = useState(() => localStorage.getItem(ADMIN_EMAIL_KEY) || '');

  // Login state: 'credentials' | 'otp' | 'forgot' | 'reset'
  const [loginStep, setLoginStep] = useState('credentials');
  const [email, setEmail] = useState('masjidety@gmail.com');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');

  // Dashboard data state
  const [activeTab, setActiveTab] = useState('announcements');
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [dashboard, setDashboard] = useState({
    stats: { announcements: 0, gallery: 0, contacts: 0, subscribers: 0 },
    announcements: [],
    gallery: [],
    contacts: [],
    subscribers: []
  });

  // Modals / inline upload
  const [addAnnOpen, setAddAnnOpen] = useState(false);
  const [galCategory, setGalCategory] = useState('community');
  const [galTitleEn, setGalTitleEn] = useState('');
  const [galTitleTa, setGalTitleTa] = useState('');
  const [galFile, setGalFile] = useState(null);
  const [galUploading, setGalUploading] = useState(false);

  const loadDashboard = async (activeToken = token) => {
    if (!activeToken) return;
    setLoading(true);
    setDataError('');
    try {
      const res = await fetchAdminDashboard(activeToken);
      setDashboard(res);
    } catch (err) {
      if (err.message.includes('401') || err.message.toLowerCase().includes('expired') || err.message.toLowerCase().includes('authentication')) {
        handleLogout();
      } else {
        setDataError(err.message || 'Failed to load dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadDashboard(token);
    }
  }, [token]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    setAuthLoading(true);
    try {
      await adminLogin(email.trim(), password);
      setAuthInfo('OTP sent to your admin email. Enter the 6-digit code below.');
      setLoginStep('otp');
    } catch (err) {
      setAuthError(err.message || 'Login failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await adminVerifyOtp(email.trim(), otp.trim());
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token);
      localStorage.setItem(ADMIN_EMAIL_KEY, res.email);
      setToken(res.token);
      setAdminEmail(res.email);
      setPassword('');
      setOtp('');
    } catch (err) {
      setAuthError(err.message || 'Invalid OTP');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminForgot = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    setAuthLoading(true);
    try {
      await forgotAdminPassword(email.trim());
      setAuthInfo('Password reset OTP sent to your admin email.');
      setLoginStep('reset');
    } catch (err) {
      setAuthError(err.message || 'Failed to send reset OTP');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminReset = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    setAuthLoading(true);
    try {
      await resetAdminPassword({ email: email.trim(), otp: otp.trim(), newPassword });
      setAuthInfo('Admin password reset! Please sign in with your new password.');
      setOtp('');
      setNewPassword('');
      setPassword('');
      setLoginStep('credentials');
    } catch (err) {
      setAuthError(err.message || 'Failed to reset password');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_EMAIL_KEY);
    setToken('');
    setAdminEmail('');
    setLoginStep('credentials');
  };

  const handleDeleteAnnouncement = async (id) => {
    await deleteAnnouncement(id);
    window.dispatchEvent(new Event('announcements-updated'));
    loadDashboard();
  };

  const handleUploadGallery = async (e) => {
    e.preventDefault();
    if (!galFile || !galTitleEn.trim()) return;
    setGalUploading(true);
    try {
      const formData = new FormData();
      formData.append('category', galCategory);
      formData.append('titleEn', galTitleEn.trim());
      formData.append('titleTa', galTitleTa.trim() || galTitleEn.trim());
      formData.append('year', String(new Date().getFullYear()));
      formData.append('image', galFile);
      await uploadGalleryItem(formData, token);
      setGalTitleEn('');
      setGalTitleTa('');
      setGalFile(null);
      loadDashboard();
    } catch (err) {
      setDataError(err.message || 'Upload failed');
    } finally {
      setGalUploading(false);
    }
  };

  const handleDeleteGallery = async (id) => {
    await deleteGalleryItem(id, token);
    loadDashboard();
  };

  const handleDeleteContact = async (id) => {
    await deleteAdminContact(id, token);
    loadDashboard();
  };

  const handleDeleteSubscriber = async (id) => {
    await deleteAdminSubscriber(id, token);
    loadDashboard();
  };

  if (!token) {
    return (
      <div className="py-12 sm:py-16 bg-masjid-cream min-h-screen flex items-center justify-center px-4">
        <Card className="w-full max-w-md p-6 sm:p-8 bg-white border border-masjid-gold/30 shadow-elevated space-y-5">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full bg-masjid-green text-masjid-gold-light flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold text-masjid-green">Admin Dashboard</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Sign in with your Masjid Admin credentials & OTP
            </p>
          </div>

          {authError && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {authInfo && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm">
              {authInfo}
            </div>
          )}

          {loginStep === 'credentials' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError('');
                      setAuthInfo('');
                      setLoginStep('forgot');
                    }}
                    className="text-xs font-semibold text-masjid-green hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
              >
                {authLoading ? 'Verifying...' : 'Continue & Send OTP'}
              </button>
            </form>
          )}

          {loginStep === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">6-Digit OTP</label>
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
                  onClick={() => setLoginStep('credentials')}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-sm font-semibold"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
                >
                  {authLoading ? 'Verifying...' : 'Verify & Open Dashboard'}
                </button>
              </div>
            </form>
          )}

          {loginStep === 'forgot' && (
            <form onSubmit={handleAdminForgot} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLoginStep('credentials')}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 text-sm font-semibold"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="flex-1 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
                >
                  {authLoading ? 'Sending OTP...' : 'Send Reset OTP'}
                </button>
              </div>
            </form>
          )}

          {loginStep === 'reset' && (
            <form onSubmit={handleAdminReset} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">6-Digit OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">New Password (min 6 chars)</label>
                <input
                  type="password"
                  minLength={6}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
              >
                {authLoading ? 'Resetting...' : 'Reset Admin Password'}
              </button>
            </form>
          )}
        </Card>
      </div>
    );
  }

  const statCards = [
    { key: 'announcements', label: 'Announcements', count: dashboard.stats.announcements, icon: Megaphone },
    { key: 'gallery', label: 'Gallery Photos', count: dashboard.stats.gallery, icon: ImageIcon },
    { key: 'contacts', label: 'Contact Messages', count: dashboard.stats.contacts, icon: MessageSquare },
    { key: 'subscribers', label: 'Subscribers', count: dashboard.stats.subscribers, icon: Users }
  ];

  return (
    <div className="py-8 sm:py-12 bg-masjid-cream min-h-screen">
      <div className="container-masjid space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-masjid-gold/30 shadow-soft">
          <div>
            <Badge variant="gold" className="mb-1">Admin Control Panel</Badge>
            <h1 className="text-2xl sm:text-3xl font-bold text-masjid-green">Eathamozhi Masjid Dashboard</h1>
            <p className="text-xs text-slate-500 mt-0.5">Signed in as {adminEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loadDashboard()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 text-slate-700 hover:bg-gray-50 text-xs font-semibold"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {dataError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {dataError}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setActiveTab(s.key)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                  activeTab === s.key
                    ? 'bg-masjid-green text-white border-masjid-green shadow-elevated'
                    : 'bg-white text-slate-800 border-masjid-gold/25 hover:border-masjid-gold'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${activeTab === s.key ? 'text-masjid-gold-light' : 'text-masjid-green'}`} />
                  <span className="text-2xl font-bold">{s.count}</span>
                </div>
                <p className={`text-xs font-semibold ${activeTab === s.key ? 'text-white/90' : 'text-slate-600'}`}>
                  {s.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'announcements' && (
          <Card className="p-5 sm:p-6 bg-white space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-masjid-green">Manage Announcements</h2>
              <button
                type="button"
                onClick={() => setAddAnnOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-masjid-green text-white text-xs sm:text-sm font-bold hover:bg-masjid-green-light"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add & Notify Subscribers</span>
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {dashboard.announcements.map((item) => (
                <div key={item._id} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={item.priority === 'high' ? 'gold' : 'green'} size="xs">
                        {t(item.category)}
                      </Badge>
                      <span className="text-xs text-slate-400">{item.date}</span>
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900">{t(item.title)}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{t(item.message)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAnnouncement(item._id)}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50 shrink-0"
                    title="Delete announcement"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <Card className="p-5 sm:p-6 bg-white">
              <h2 className="text-lg font-bold text-masjid-green mb-4">Upload New Photo</h2>
              <form onSubmit={handleUploadGallery} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Category</label>
                  <select
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                  >
                    {galleryCategories.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id}>{t(c.label)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={galTitleEn}
                    onChange={(e) => setGalTitleEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Title (Tamil)</label>
                  <input
                    type="text"
                    value={galTitleTa}
                    onChange={(e) => setGalTitleTa(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Photo File *</label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => setGalFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={galUploading}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-masjid-green text-white text-sm font-bold hover:bg-masjid-green-light disabled:opacity-60"
                >
                  <Upload className="w-4 h-4" />
                  <span>{galUploading ? 'Uploading...' : 'Upload'}</span>
                </button>
              </form>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dashboard.gallery.map((item) => (
                <Card key={item._id} className="overflow-hidden bg-white flex flex-col">
                  <img
                    src={resolveMediaUrl(item.src)}
                    alt={t(item.title)}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-slate-900 truncate">{t(item.title)}</p>
                      <span className="text-[11px] text-slate-500">{item.category} • {item.year}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(item._id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 shrink-0"
                      title="Delete photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contacts' && (
          <Card className="p-5 sm:p-6 bg-white space-y-4">
            <h2 className="text-lg font-bold text-masjid-green">Contact Inquiries</h2>
            <div className="divide-y divide-gray-100">
              {dashboard.contacts.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">No contact messages yet.</p>
              ) : (
                dashboard.contacts.map((c) => (
                  <div key={c._id} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-slate-900">{c.name}</span>
                        {c.email && <span className="text-xs text-slate-500">({c.email})</span>}
                        <Badge variant="green" size="xs">{c.method}</Badge>
                      </div>
                      {c.subject && <p className="text-xs font-semibold text-masjid-green">{c.subject}</p>}
                      <p className="text-xs sm:text-sm text-slate-700">{c.message}</p>
                      <p className="text-[11px] text-slate-400">{new Date(c.createdAt).toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteContact(c._id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 shrink-0"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {activeTab === 'subscribers' && (
          <Card className="p-5 sm:p-6 bg-white space-y-4">
            <h2 className="text-lg font-bold text-masjid-green">Website Subscribers</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-slate-500">
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Language</th>
                    <th className="py-2 pr-4">Subscribed</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {dashboard.subscribers.map((sub) => (
                    <tr key={sub._id}>
                      <td className="py-3 pr-4 font-semibold text-slate-900">{sub.email}</td>
                      <td className="py-3 pr-4 text-slate-600">{sub.name || '—'}</td>
                      <td className="py-3 pr-4 uppercase text-xs">{sub.language}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteSubscriber(sub._id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                          title="Remove subscriber"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>

      <AddAnnouncementModal
        isOpen={addAnnOpen}
        onClose={() => setAddAnnOpen(false)}
        onCreated={() => loadDashboard()}
      />
    </div>
  );
}
