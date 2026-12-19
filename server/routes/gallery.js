import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
import GalleryItem from '../models/GalleryItem.js';
import GalleryOtp from '../models/GalleryOtp.js';
import { sendGalleryOtpEmail } from '../config/mailer.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '..', 'uploads', 'gallery');
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
    cb(null, safeName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

function getSecret() {
  return process.env.JWT_SECRET || process.env.OTP_SECRET || 'masjid_gallery_default_secret';
}

function hashOtp(email, otp) {
  return crypto
    .createHash('sha256')
    .update(`${email.toLowerCase()}:${otp}:${getSecret()}`)
    .digest('hex');
}

function signGalleryToken(email) {
  const payload = Buffer.from(
    JSON.stringify({ email: email.toLowerCase(), exp: Date.now() + 30 * 60 * 1000 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyGalleryToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : req.headers['x-gallery-token'];

  if (!token || !token.includes('.')) {
    return res.status(401).json({ error: 'Gallery OTP verification is required' });
  }

  const [payload, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');

  if (sig.length !== expectedSig.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return res.status(401).json({ error: 'Invalid gallery verification token' });
  }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp) {
      return res.status(401).json({ error: 'Gallery verification expired. Please request a new OTP.' });
    }
    req.galleryEmail = data.email;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid verification token payload' });
  }
}

// GET /api/gallery — Fetch all gallery items
router.get('/', async (_req, res) => {
  try {
    const items = await GalleryItem.find().sort({ createdAt: -1 }).lean();
    res.json({ items });
  } catch (err) {
    console.error('Error fetching gallery:', err);
    res.status(500).json({ error: 'Failed to fetch gallery items' });
  }
});

// POST /api/gallery/send-otp — Send 6-digit OTP via Gmail SMTP (Gallery section only)
router.post('/send-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const otpHash = hashOtp(email, otp);

    await GalleryOtp.deleteMany({ email });
    await GalleryOtp.create({ email, otpHash });

    await sendGalleryOtpEmail(email, otp);
    res.json({ message: 'OTP sent successfully to your Gmail address', email });
  } catch (err) {
    console.error('Error sending gallery OTP:', err);
    res.status(500).json({ error: err.message || 'Failed to send OTP email. Check SMTP configuration.' });
  }
});

// POST /api/gallery/verify-otp — Verify OTP and issue short-lived Gallery token
router.post('/verify-otp', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }

    const record = await GalleryOtp.findOne({ email });
    if (!record) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (record.otpHash !== hashOtp(email, otp)) {
      return res.status(400).json({ error: 'Invalid OTP code' });
    }

    await GalleryOtp.deleteMany({ email });
    const token = signGalleryToken(email);
    res.json({ message: 'OTP verified successfully', token, email });
  } catch (err) {
    console.error('Error verifying gallery OTP:', err);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
});

// POST /api/gallery — Upload/add a new gallery photo (OTP verified)
router.post('/', verifyGalleryToken, upload.single('image'), async (req, res) => {
  try {
    const { category, titleEn, titleTa, captionEn, captionTa, year, src } = req.body;
    const imageSrc = req.file ? `/uploads/gallery/${req.file.filename}` : (src || '').trim();

    if (!imageSrc) {
      return res.status(400).json({ error: 'An image file or image URL is required' });
    }
    if (!titleEn || !titleEn.trim()) {
      return res.status(400).json({ error: 'Photo title (English) is required' });
    }

    const created = await GalleryItem.create({
      category: ['masjid', 'eid', 'ramadan', 'youth', 'community'].includes(category) ? category : 'community',
      src: imageSrc,
      title: {
        en: titleEn.trim(),
        ta: (titleTa || titleEn).trim()
      },
      caption: {
        en: (captionEn || '').trim(),
        ta: (captionTa || captionEn || '').trim()
      },
      year: (year || String(new Date().getFullYear())).trim(),
      uploadedBy: req.galleryEmail
    });

    res.status(201).json({ item: created });
  } catch (err) {
    console.error('Error creating gallery item:', err);
    res.status(500).json({ error: 'Failed to save gallery photo' });
  }
});

// PATCH /api/gallery/:id — Update a gallery photo (OTP or Admin verified)
router.patch('/:id', verifyGalleryToken, async (req, res) => {
  try {
    const { category, title, caption, year } = req.body;
    const updates = {};
    if (category && ['masjid', 'eid', 'ramadan', 'youth', 'community'].includes(category)) {
      updates.category = category;
    }
    if (title?.en) {
      updates.title = { en: title.en.trim(), ta: (title.ta || title.en).trim() };
    }
    if (caption) {
      updates.caption = { en: (caption.en || '').trim(), ta: (caption.ta || caption.en || '').trim() };
    }
    if (year) {
      updates.year = String(year).trim();
    }

    const updated = await GalleryItem.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    res.json({ item: updated });
  } catch (err) {
    console.error('Error updating gallery item:', err);
    res.status(500).json({ error: 'Failed to update gallery photo' });
  }
});

// DELETE /api/gallery/:id — Delete a gallery photo (OTP verified)
router.delete('/:id', verifyGalleryToken, async (req, res) => {
  try {
    const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    res.json({ message: 'Gallery photo deleted' });
  } catch (err) {
    console.error('Error deleting gallery item:', err);
    res.status(500).json({ error: 'Failed to delete gallery photo' });
  }
});

export default router;
