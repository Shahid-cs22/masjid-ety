import express from 'express';
import Announcement from '../models/Announcement.js';
import Subscriber from '../models/Subscriber.js';
import { sendAnnouncementToSubscribers } from '../config/mailer.js';
import { verifyAdminToken } from './admin.js';

const router = express.Router();

// GET /api/announcements — Fetch active announcements (high priority first, newest date first)
router.get('/', async (req, res) => {
  try {
    const items = await Announcement.find({ active: true }).sort({ date: -1, createdAt: -1 }).lean();
    items.sort((a, b) => {
      if (a.priority === 'high' && b.priority !== 'high') return -1;
      if (a.priority !== 'high' && b.priority === 'high') return 1;
      return 0;
    });
    res.json({ announcements: items });
  } catch (err) {
    console.error('Error fetching announcements:', err);
    res.status(500).json({ error: 'Failed to fetch announcements' });
  }
});

// GET /api/announcements/:id — Fetch a single announcement by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Announcement.findById(req.params.id).lean();
    if (!item) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ announcement: item });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid announcement ID' });
    }
    console.error('Error fetching announcement:', err);
    res.status(500).json({ error: 'Failed to fetch announcement' });
  }
});

// POST /api/announcements — Create a new announcement (Admin only)
router.post('/', verifyAdminToken, async (req, res) => {
  try {
    const { priority, category, title, date, dateFormatted, message, actionLink, actionLabel } = req.body;

    if (!title?.en || !message?.en || !category?.en) {
      return res.status(400).json({ error: 'English title, message, and category are required' });
    }

    const isoDate = date || new Date().toISOString().slice(0, 10);
    const created = await Announcement.create({
      priority: priority === 'high' ? 'high' : 'normal',
      active: true,
      category: { ta: category.ta || category.en, en: category.en },
      title: { ta: title.ta || title.en, en: title.en },
      date: isoDate,
      dateFormatted: dateFormatted || { ta: isoDate, en: isoDate },
      message: { ta: message.ta || message.en, en: message.en },
      actionLink: actionLink || null,
      actionLabel: actionLabel?.en ? { ta: actionLabel.ta || actionLabel.en, en: actionLabel.en } : null
    });

    const subscribers = await Subscriber.find().lean();
    const { sent } = await sendAnnouncementToSubscribers(subscribers, created);

    res.status(201).json({ announcement: created, notifiedCount: sent });
  } catch (err) {
    console.error('Error creating announcement:', err);
    res.status(500).json({ error: 'Failed to create announcement' });
  }
});

// PATCH /api/announcements/:id — Update an existing announcement (Admin only)
router.patch('/:id', verifyAdminToken, async (req, res) => {
  try {
    const allowedFields = [
      'priority',
      'active',
      'category',
      'title',
      'date',
      'dateFormatted',
      'message',
      'actionLink',
      'actionLabel'
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const updated = await Announcement.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ announcement: updated });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid announcement ID' });
    }
    console.error('Error updating announcement:', err);
    res.status(500).json({ error: 'Failed to update announcement' });
  }
});

// DELETE /api/announcements/:id — Delete an announcement (Admin only)
router.delete('/:id', verifyAdminToken, async (req, res) => {
  try {
    const deleted = await Announcement.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ message: 'Announcement deleted' });
  } catch (err) {
    console.error('Error deleting announcement:', err);
    res.status(500).json({ error: 'Failed to delete announcement' });
  }
});

export default router;
