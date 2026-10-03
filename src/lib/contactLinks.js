import { contactConfig } from '../data/contact';

/**
 * Construct a safe, properly URL-encoded mailto: link for the email client
 */
export function buildMailtoUrl({ name, email, subject, message }) {
  const recipient = contactConfig.email;
  const cleanSubject = (subject || 'Query from Eathamozhi Masjid Website').trim();
  
  const bodyText = [
    `Name: ${name || 'Visitor'}`,
    `Email: ${email || 'Not provided'}`,
    '',
    'Query:',
    message || ''
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;
}

/**
 * Construct a safe, properly URL-encoded WhatsApp wa.me link
 */
export function buildWhatsAppUrl({ name, message }) {
  const phone = contactConfig.whatsapp.replace(/[^0-9]/g, '');
  
  const textMessage = [
    'Assalamu Alaikum / Hello Eathamozhi Masjid,',
    '',
    `Name: ${name || 'Visitor'}`,
    '',
    'Message:',
    message || ''
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(textMessage)}`;
}
