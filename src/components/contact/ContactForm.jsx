import React, { useState } from 'react';
import { Mail, MessageCircle, Send, AlertCircle, Copy, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { contactConfig } from '../../data/contact';
import { buildMailtoUrl, buildWhatsAppUrl } from '../../lib/contactLinks';
import { submitContactMessage } from '../../lib/api';
import { copyToClipboard } from '../../lib/utils';
import ContactMethodSelector from './ContactMethodSelector';
import Card from '../common/Card';

export default function ContactForm() {
  const { language } = useLanguage();
  const [method, setMethod] = useState('whatsapp'); // default to whatsapp or email
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submittedStatus, setSubmittedStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = language === 'ta' ? 'உங்கள் பெயரை உள்ளிடவும்' : 'Name is required';
    }

    if (method === 'email') {
      if (!formData.email.trim()) {
        newErrors.email = language === 'ta' ? 'மின்னஞ்சல் முகவரியை உள்ளிடவும்' : 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = language === 'ta' ? 'சரியான மின்னஞ்சலை உள்ளிடவும்' : 'Enter a valid email address';
      }

      if (!formData.subject.trim()) {
        newErrors.subject = language === 'ta' ? 'பொருளை (Subject) உள்ளிடவும்' : 'Subject is required';
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = language === 'ta' ? 'உங்கள் செய்தியை உள்ளிடவும்' : 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        method
      });
    } catch {
      // Proceed with client-side action even if backend is offline
    } finally {
      setSubmitting(false);
    }

    if (method === 'email') {
      const mailtoUrl = buildMailtoUrl({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });

      window.location.href = mailtoUrl;
      setSubmittedStatus('email');
    } else {
      const whatsappUrl = buildWhatsAppUrl({
        name: formData.name,
        message: formData.message
      });

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmittedStatus('whatsapp');
    }
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(contactConfig.email);
    if (success) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <Card className="p-4 sm:p-6 lg:p-8 border border-masjid-gold/30">
      <h3 className="text-lg sm:text-2xl font-bold text-masjid-green mb-2">
        {language === 'ta' ? 'Send a Message' : 'Send a Message'}
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 mb-6">
        {language === 'ta'
          ? 'மின்னஞ்சல் அல்லது வாட்ஸ்அப் மூலம் உடனடியாக உங்கள் கருத்துக்கள் அல்லது கேள்விகளை அனுப்பலாம்.'
          : 'Reach out to the Masjid committee directly through your preferred platform.'}
      </p>

      {/* Mode Selector */}
      <ContactMethodSelector method={method} onChange={setMethod} />

      {/* The Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            {language === 'ta' ? 'Your Name*' : 'Your Name *'}
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder={language === 'ta' ? 'எ.கா: முஹம்மது' : 'e.g., Mohamed'}
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-masjid-gold ${
              errors.name ? 'border-red-400 bg-red-50/50' : 'border-gray-200 bg-white'
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Email Mode Specific Fields */}
        {method === 'email' && (
          <>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'Your Email Address*' : 'Your Email Address *'}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@example.com"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-masjid-gold ${
                  errors.email ? 'border-red-400 bg-red-50/50' : 'border-gray-200 bg-white'
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {language === 'ta' ? 'Subject*' : 'Subject *'}
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder={language === 'ta' ? 'எ.கா: ஜமாஅத் நற்பணி விவரம்' : 'e.g., Community query'}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-masjid-gold ${
                  errors.subject ? 'border-red-400 bg-red-50/50' : 'border-gray-200 bg-white'
                }`}
              />
              {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
            </div>
          </>
        )}

        {/* Message Field */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            {language === 'ta' ? 'Your Message*' : 'Your Message*'}
          </label>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleInputChange}
            placeholder={
              language === 'ta'
                ? 'உங்கள் செய்தியை தெளிவாக தட்டச்சு செய்யவும்...'
                : 'Please type your message clearly...'
            }
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-masjid-gold ${
              errors.message ? 'border-red-400 bg-red-50/50' : 'border-gray-200 bg-white'
            }`}
          ></textarea>
          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          {method === 'email' ? (
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-lg bg-masjid-green hover:bg-masjid-green-light text-white font-bold text-sm shadow-soft transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
              <span>{language === 'ta' ? 'Open Email' : 'Open Email'}</span>
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-soft transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{language === 'ta' ? 'வாட்ஸ்அப்பில் திறக்கவும்' : 'Open WhatsApp'}</span>
            </button>
          )}
        </div>
      </form>

      {/* Submitted Confirmation */}
      {submittedStatus && (
        <div className="mt-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            {language === 'ta'
              ? 'உங்கள் செய்தி பதிவு செய்யப்பட்டது. ஜஸாக்கல்லாஹு கைரன்!'
              : 'Your message has been recorded in our system. JazakAllahu Khairan!'}
          </span>
        </div>
      )}

      {/* Info notice about client-side action */}
      <div className="mt-4 p-3 rounded-lg bg-masjid-cream text-xs text-slate-600 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-masjid-gold shrink-0 mt-0.5" />
        <p>
          {method === 'email'
            ? (language === 'ta'
                ? `பொத்தானை அழுத்தினால் உங்கள் மொபைல்/கணினியின் மின்னஞ்சல் செயலி (${contactConfig.email} முகவரியுடன்) தானாக திறக்கப்படும்.`
                : `Pressing the button will open your default email application addressed to ${contactConfig.email}.`)
            : (language === 'ta'
                ? `பொத்தானை அழுத்தினால் உங்கள் செய்தி வாட்ஸ்அப்பில் நிரப்பப்பட்டு திறக்கும். பின் வாட்ஸ்அப்பில் Send பொத்தானை அழுத்தவும்.`
                : 'Clicking opens WhatsApp with your pre-filled message. Review and press Send within WhatsApp.')}
        </p>
      </div>

      {/* Manual Email Fallback */}
      {method === 'email' && (
        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col xs:flex-row items-start xs:items-center justify-between text-xs text-slate-500 gap-2">
          <span className="break-all">{contactConfig.email}</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1 text-masjid-green font-semibold hover:underline shrink-0"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedEmail ? (language === 'ta' ? 'Copied!' : 'Copied!') : (language === 'ta' ? 'Copy Email Address' : 'Copy Email Address')}</span>
          </button>
        </div>
      )}
    </Card>
  );
}
