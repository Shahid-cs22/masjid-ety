import express from 'express';
import crypto from 'crypto';
import Admin from '../models/Admin.js';
import GalleryOtp from '../models/GalleryOtp.js';
import Announcement from '../models/Announcement.js';
import GalleryItem from '../models/GalleryItem.js';
import ContactMessage from '../models/ContactMessage.js';
import Subscriber from '../models/Subscriber.js';
import SiteContent from '../models/SiteContent.js';
import { sendOtpEmail } from '../config/mailer.js';

const router = express.Router();

function getSecret() {
  return process.env.JWT_SECRET || process.env.OTP_SECRET || 'masjid_admin_default_secret';
}

function getExpiryMs() {
  const val = String(process.env.JWT_EXPIRES_IN || '7d').trim();
  const match = /^(\d+)([smhd])$/.exec(val);
  if (!match) return 7 * 24 * 60 * 60 * 1000;
  const num = Number(match[1]);
  const mult = { s: 1000, m: 60000, h: 3600000, d: 86400000 }[match[2]];
  return num * mult;
}

function hashOtp(email, otp) {
  return crypto
    .createHash('sha256')
    .update(`admin:${email.toLowerCase()}:${otp}:${getSecret()}`)
    .digest('hex');
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
}

function signAdminToken(admin) {
  const payload = Buffer.from(
    JSON.stringify({ email: admin.email, role: admin.role, exp: Date.now() + getExpiryMs() })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

// POST /api/admin/login — Verify admin email + password and send 6-digit OTP
router.post('/login', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await GalleryOtp.deleteMany({ email: `admin:${email}` });
    await GalleryOtp.create({ email: `admin:${email}`, otpHash: hashOtp(email, otp) });

    await sendOtpEmail(email, otp, 'Admin Login Verification');
    res.json({ message: 'Credentials verified. OTP sent to admin email.', email });
  } catch (err) {
    console.error('Error in admin login:', err);
    res.status(500).json({ error: err.message || 'Failed to process admin login' });
  }
});

// POST /api/admin/send-otp — Send 6-digit OTP to registered admin email
router.post('/send-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ error: 'Admin email is required' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ error: 'Admin account not found' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await GalleryOtp.deleteMany({ email: `admin:${email}` });
    await GalleryOtp.create({ email: `admin:${email}`, otpHash: hashOtp(email, otp) });

    await sendOtpEmail(email, otp, 'Admin Verification');
    res.json({ message: 'OTP sent to admin email', email });
  } catch (err) {
    console.error('Error sending admin OTP:', err);
    res.status(500).json({ error: err.message || 'Failed to send admin OTP' });
  }
});

// POST /api/admin/verify-otp — Verify OTP and issue signed adminToken
router.post('/verify-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }

    const record = await GalleryOtp.findOne({ email: `admin:${email}` });
    if (!record) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (record.otpHash !== hashOtp(email, otp)) {
      return res.status(400).json({ error: 'Invalid OTP code' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ error: 'Admin account not found' });
    }

    await GalleryOtp.deleteMany({ email: `admin:${email}` });
    const token = signAdminToken(admin);
    res.json({ message: 'Admin OTP verified successfully', token, email: admin.email, role: admin.role });
  } catch (err) {
    console.error('Error verifying admin OTP:', err);
    res.status(500).json({ error: 'Failed to verify admin OTP' });
  }
});

// POST /api/admin/forgot-password — Send 6-digit reset OTP to registered admin
router.post('/forgot-password', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ error: 'Admin email is required' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ error: 'Admin account not found' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await GalleryOtp.deleteMany({ email: `admin-reset:${email}` });
    await GalleryOtp.create({ email: `admin-reset:${email}`, otpHash: hashOtp(email, otp) });

    await sendOtpEmail(email, otp, 'Admin Password Reset');
    res.json({ message: 'Password reset OTP sent to admin email', email });
  } catch (err) {
    console.error('Error in admin forgot-password:', err);
    res.status(500).json({ error: err.message || 'Failed to send admin reset OTP' });
  }
});

// POST /api/admin/reset-password — Verify OTP and update admin password
router.post('/reset-password', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();
    const newPassword = String(req.body.newPassword || '');

    if (!email || !otp || newPassword.length < 6) {
      return res.status(400).json({ error: 'Email, OTP, and a new password (min 6 chars) are required' });
    }

    const record = await GalleryOtp.findOne({ email: `admin-reset:${email}` });
    if (!record) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (record.otpHash !== hashOtp(email, otp)) {
      return res.status(400).json({ error: 'Invalid OTP code' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ error: 'Admin account not found' });
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(newPassword, salt, 64).toString('hex');
    admin.passwordHash = `${salt}:${derived}`;
    await admin.save();
    await GalleryOtp.deleteMany({ email: `admin-reset:${email}` });

    res.json({ message: 'Admin password reset successfully. You can now sign in.' });
  } catch (err) {
    console.error('Error in admin reset-password:', err);
    res.status(500).json({ error: 'Failed to reset admin password' });
  }
});

export function verifyAdminToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token || !token.includes('.')) {
    return res.status(401).json({ error: 'Admin authentication required' });
  }

  const [payload, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  if (sig.length !== expectedSig.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return res.status(401).json({ error: 'Invalid admin token' });
  }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp || data.role !== 'admin') {
      return res.status(401).json({ error: 'Admin session expired. Please log in again.' });
    }
    req.admin = data;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid admin token payload' });
  }
}

// GET /api/admin/dashboard — Fetch full dashboard data
router.get('/dashboard', verifyAdminToken, async (_req, res) => {
  try {
    const [announcements, gallery, contacts, subscribers, siteContent] = await Promise.all([
      Announcement.find().sort({ createdAt: -1 }).lean(),
      GalleryItem.find().sort({ createdAt: -1 }).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).lean(),
      Subscriber.find().select('-passwordHash').sort({ createdAt: -1 }).lean(),
      SiteContent.findOne({ key: 'main' }).lean()
    ]);

    res.json({
      stats: {
        announcements: announcements.length,
        gallery: gallery.length,
        contacts: contacts.length,
        subscribers: subscribers.length
      },
      announcements,
      gallery,
      contacts,
      subscribers,
      siteContent: siteContent || {}
    });
  } catch (err) {
    console.error('Error loading admin dashboard:', err);
    res.status(500).json({ error: 'Failed to load dashboard data' });
  }
});

// PUT /api/admin/site-content — Force publish live website content overrides
router.put('/site-content', verifyAdminToken, async (req, res) => {
  try {
    const { forcedBanner, heroTitle, heroDescription, donationTitle, donationDescription } = req.body;

    const updated = await SiteContent.findOneAndUpdate(
      { key: 'main' },
      {
        $set: {
          key: 'main',
          forcedBanner: {
            active: Boolean(forcedBanner?.active),
            en: (forcedBanner?.en || '').trim(),
            ta: (forcedBanner?.ta || '').trim()
          },
          heroTitle: {
            en: (heroTitle?.en || '').trim(),
            ta: (heroTitle?.ta || '').trim()
          },
          heroDescription: {
            en: (heroDescription?.en || '').trim(),
            ta: (heroDescription?.ta || '').trim()
          },
          donationTitle: {
            en: (donationTitle?.en || '').trim(),
            ta: (donationTitle?.ta || '').trim()
          },
          donationDescription: {
            en: (donationDescription?.en || '').trim(),
            ta: (donationDescription?.ta || '').trim()
          },
          updatedBy: req.admin.email
        }
      },
      { upsert: true, new: true }
    ).lean();

    res.json({ message: 'Site content published live!', siteContent: updated });
  } catch (err) {
    console.error('Error updating site content:', err);
    res.status(500).json({ error: 'Failed to publish site content' });
  }
});

// DELETE /api/admin/contacts/:id — Delete a contact message
router.delete('/contacts/:id', verifyAdminToken, async (req, res) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Contact message not found' });
    res.json({ message: 'Contact message deleted' });
  } catch (err) {
    console.error('Error deleting contact message:', err);
    res.status(500).json({ error: 'Failed to delete contact message' });
  }
});

// DELETE /api/admin/subscribers/:id — Remove a subscriber
router.delete('/subscribers/:id', verifyAdminToken, async (req, res) => {
  try {
    const deleted = await Subscriber.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Subscriber not found' });
    res.json({ message: 'Subscriber removed' });
  } catch (err) {
    console.error('Error removing subscriber:', err);
    res.status(500).json({ error: 'Failed to remove subscriber' });
  }
});

export default router;
