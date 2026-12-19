import express from 'express';
import crypto from 'crypto';
import Admin from '../models/Admin.js';
import GalleryOtp from '../models/GalleryOtp.js';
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
    res.status(500).json({ error: 'Failed to process admin login' });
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
    res.status(500).json({ error: 'Failed to send admin OTP' });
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

export default router;
