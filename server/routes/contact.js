import express from 'express';
import ContactMessage from '../models/ContactMessage.js';
import { verifyAdminToken } from './admin.js';

const router = express.Router();

// POST /api/contact — Save a contact inquiry to MongoDB
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message, method } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }
    if (method === 'email' && (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
      return res.status(400).json({ error: 'Valid email is required for email inquiries' });
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: (email || '').trim().toLowerCase(),
      subject: (subject || '').trim(),
      message: message.trim(),
      method: method === 'email' ? 'email' : 'whatsapp'
    });

    res.status(201).json({
      message: 'Your message has been saved successfully',
      contact: saved
    });
  } catch (err) {
    console.error('Error saving contact message:', err);
    res.status(500).json({ error: 'Failed to save contact message' });
  }
});

// GET /api/contact — Retrieve saved contact messages (Admin only)
router.get('/', verifyAdminToken, async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    res.json({ messages });
  } catch (err) {
    console.error('Error fetching contact messages:', err);
    res.status(500).json({ error: 'Failed to fetch contact messages' });
  }
});

export default router;
