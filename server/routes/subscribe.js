import express from 'express';
import Subscriber from '../models/Subscriber.js';

const router = express.Router();

// POST /api/subscribe — Subscribe a visitor to website updates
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
      subscriber
    });
  } catch (err) {
    console.error('Error subscribing:', err);
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

export default router;
