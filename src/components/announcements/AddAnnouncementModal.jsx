import React, { useState } from 'react';
import { Megaphone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '../common/Modal';
import { createAnnouncement } from '../../lib/api';

export default function AddAnnouncementModal({ isOpen, onClose, onCreated }) {
  const [priority, setPriority] = useState('normal');
  const [categoryEn, setCategoryEn] = useState('General Notice');
  const [titleEn, setTitleEn] = useState('');
  const [titleTa, setTitleTa] = useState('');
  const [messageEn, setMessageEn] = useState('');
  const [messageTa, setMessageTa] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successInfo, setSuccessInfo] = useState(null);

  const resetAndClose = () => {
    setError('');
    if (successInfo) {
      setTitleEn('');
      setTitleTa('');
      setMessageEn('');
      setMessageTa('');
      setSuccessInfo(null);
    }
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!titleEn.trim() || !messageEn.trim()) {
      setError('Title and message (English) are required');
      return;
    }

    setLoading(true);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const res = await createAnnouncement({
        priority,
        category: { en: categoryEn.trim() || 'Notice', ta: categoryEn.trim() || 'Notice' },
        title: { en: titleEn.trim(), ta: titleTa.trim() || titleEn.trim() },
        message: { en: messageEn.trim(), ta: messageTa.trim() || messageEn.trim() },
        date: today,
        dateFormatted: { en: today, ta: today }
      });

      if (onCreated && res.announcement) {
        onCreated(res.announcement);
      }
      window.dispatchEvent(new Event('announcements-updated'));
      setSuccessInfo({ notifiedCount: res.notifiedCount ?? 0 });
    } catch (err) {
      setError(err.message || 'Failed to add notification');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title="Add & Broadcast Notification"
      size="md"
    >
      <div className="space-y-4 font-english">
        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successInfo ? (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-lg text-masjid-green">Notification Published!</h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Email notification sent to {successInfo.notifiedCount} subscriber(s).
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2 rounded-lg bg-masjid-green text-white font-bold text-sm"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-masjid-cream border border-masjid-gold/25 text-xs text-slate-600">
              <Megaphone className="w-4 h-4 text-masjid-green shrink-0" />
              <span>
                Publishing this notification will automatically email all website subscribers.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                >
                  <option value="normal">Normal</option>
                  <option value="high">High / Urgent</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Category (English)
                </label>
                <input
                  type="text"
                  value={categoryEn}
                  onChange={(e) => setCategoryEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Title (English) *
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g., Special Bayan This Friday"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Title (Tamil - optional)
              </label>
              <input
                type="text"
                value={titleTa}
                onChange={(e) => setTitleTa(e.target.value)}
                placeholder="Optional Tamil title"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Message (English) *
              </label>
              <textarea
                rows={3}
                required
                value={messageEn}
                onChange={(e) => setMessageEn(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold resize-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Message (Tamil - optional)
              </label>
              <textarea
                rows={2}
                value={messageTa}
                onChange={(e) => setMessageTa(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-masjid-gold resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Publishing & Notifying...' : 'Publish & Notify Subscribers'}</span>
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
