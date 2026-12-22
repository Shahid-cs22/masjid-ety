import express from 'express';
import crypto from 'crypto';
import Subscriber from '../models/Subscriber.js';
import GalleryOtp from '../models/GalleryOtp.js';
import { sendOtpEmail } from '../config/mailer.js';

const router = express.Router();

function getSecret() {
  return process.env.JWT_SECRET || process.env.OTP_SECRET || 'masjid_subscribe_default_secret';
}

function hashOtp(prefix, email, otp) {
  return crypto
    .createHash('sha256')
    .update(`${prefix}:${email.toLowerCase()}:${otp}:${getSecret()}`)
    .digest('hex');
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
}

// POST /api/subscribe/send-otp — Send 6-digit OTP to verify subscriber email
router.post('/send-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await GalleryOtp.deleteMany({ email: `subscribe:${email}` });
    await GalleryOtp.create({ email: `subscribe:${email}`, otpHash: hashOtp('subscribe', email, otp) });

    await sendOtpEmail(email, otp, 'Website Subscription Verification');
    res.json({ message: 'OTP sent to your email address', email });
  } catch (err) {
    console.error('Error sending subscribe OTP:', err);
    res.status(500).json({ error: err.message || 'Failed to send verification OTP' });
  }
});

// POST /api/subscribe/verify-otp — Verify OTP and save subscriber (with optional password)
router.post('/verify-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();
    const name = (req.body.name || '').trim();
    const password = String(req.body.password || '');
    const language = req.body.language === 'ta' ? 'ta' : 'en';

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }

    const record = await GalleryOtp.findOne({ email: `subscribe:${email}` });
    if (!record) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (record.otpHash !== hashOtp('subscribe', email, otp)) {
      return res.status(400).json({ error: 'Invalid OTP code' });
    }

    await GalleryOtp.deleteMany({ email: `subscribe:${email}` });

    const existing = await Subscriber.findOne({ email });
    if (existing) {
      if (password && !existing.passwordHash) {
        existing.passwordHash = hashPassword(password);
        await existing.save();
      }
      return res.status(200).json({
        alreadySubscribed: true,
        message: 'You are already subscribed to Eathamozhi Masjid updates.'
      });
    }

    const subscriber = await Subscriber.create({
      email,
      name,
      passwordHash: password ? hashPassword(password) : '',
      language
    });
    res.status(201).json({
      alreadySubscribed: false,
      message: 'Subscribed successfully! JazakAllahu Khairan.',
      subscriber: {
        _id: subscriber._id,
        email: subscriber.email,
        name: subscriber.name,
        language: subscriber.language,
        createdAt: subscriber.createdAt
      }
    });
  } catch (err) {
    console.error('Error verifying subscribe OTP:', err);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
});

// POST /api/subscribe/login — Sign in existing subscriber with email + password
router.post('/login', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const subscriber = await Subscriber.findOne({ email });
    if (!subscriber) {
      return res.status(404).json({ error: 'No subscription found for this email' });
    }

    if (!subscriber.passwordHash || !verifyPassword(password, subscriber.passwordHash)) {
      return res.status(401).json({ error: 'Invalid password. Use Forgot Password to reset via OTP.' });
    }

    res.json({
      message: 'Welcome back! Gallery unlocked.',
      email: subscriber.email,
      name: subscriber.name
    });
  } catch (err) {
    console.error('Error in subscriber login:', err);
    res.status(500).json({ error: 'Failed to sign in' });
  }
});

// POST /api/subscribe/forgot-password — Send 6-digit OTP to reset subscriber password
router.post('/forgot-password', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    const subscriber = await Subscriber.findOne({ email });
    if (!subscriber) {
      return res.status(404).json({ error: 'No subscription found for this email' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await GalleryOtp.deleteMany({ email: `sub-reset:${email}` });
    await GalleryOtp.create({ email: `sub-reset:${email}`, otpHash: hashOtp('sub-reset', email, otp) });

    await sendOtpEmail(email, otp, 'Password Reset Verification');
    res.json({ message: 'Password reset OTP sent to your email', email });
  } catch (err) {
    console.error('Error sending password reset OTP:', err);
    res.status(500).json({ error: err.message || 'Failed to send password reset OTP' });
  }
});

// POST /api/subscribe/reset-password — Verify OTP and set new subscriber password
router.post('/reset-password', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();
    const newPassword = String(req.body.newPassword || '');

    if (!email || !otp || newPassword.length < 4) {
      return res.status(400).json({ error: 'Email, OTP, and a new password (min 4 chars) are required' });
    }

    const record = await GalleryOtp.findOne({ email: `sub-reset:${email}` });
    if (!record) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (record.otpHash !== hashOtp('sub-reset', email, otp)) {
      return res.status(400).json({ error: 'Invalid OTP code' });
    }

    const subscriber = await Subscriber.findOne({ email });
    if (!subscriber) {
      return res.status(404).json({ error: 'Subscriber not found' });
    }

    subscriber.passwordHash = hashPassword(newPassword);
    await subscriber.save();
    await GalleryOtp.deleteMany({ email: `sub-reset:${email}` });

    res.json({ message: 'Password reset successfully! Gallery unlocked.', email });
  } catch (err) {
    console.error('Error resetting subscriber password:', err);
    res.status(500).json({ error: 'Failed to reset password' });
  }
});

// POST /api/subscribe — Direct subscribe (legacy fallback)
router.post('/', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const name = (req.body.name || '').trim();
    const language = req.body.language === 'ta' ? 'ta' : 'en';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    const existing = await Subscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({
        alreadySubscribed: true,
        message: 'You are already subscribed to Eathamozhi Masjid updates.'
      });
    }

    const subscriber = await Subscriber.create({ email, name, language });
    res.status(201).json({
      alreadySubscribed: false,
      message: 'Subscribed successfully! JazakAllahu Khairan.',
      subscriber: {
        _id: subscriber._id,
        email: subscriber.email,
        name: subscriber.name,
        language: subscriber.language,
        createdAt: subscriber.createdAt
      }
    });
  } catch (err) {
    console.error('Error subscribing:', err);
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

export default router;
