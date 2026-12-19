import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import announcementsRouter from './routes/announcements.js';
import galleryRouter from './routes/gallery.js';
import contactRouter from './routes/contact.js';
import subscribeRouter from './routes/subscribe.js';
import adminRouter from './routes/admin.js';
import SiteContent from './models/SiteContent.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://masjid-ety.vercel.app',
  'http://localhost:5173',
  process.env.CLIENT_URL,
  process.env.FRONTEND_URL
]
  .filter(Boolean)
  .map((url) => url.replace(/\/+$/, ''));

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'eathamozhi-masjid-server' });
});

app.use('/api/announcements', announcementsRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/contact', contactRouter);
app.use('/api/subscribe', subscribeRouter);
app.use('/api/admin', adminRouter);

app.get('/api/site-content', async (_req, res) => {
  try {
    const content = await SiteContent.findOne({ key: 'main' }).lean();
    res.json({ siteContent: content || {} });
  } catch {
    res.json({ siteContent: {} });
  }
});

const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
