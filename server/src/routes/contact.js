import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import ContactMessage from '../models/ContactMessage.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many messages submitted. Please try again later.' },
});

router.post('/', contactLimiter, async (req, res, next) => {
  const { name, email, subject, message } = req.body ?? {};

  if ([name, email, subject, message].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Name, email, subject, and message are required.' });
  }

  const normalizedEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (name.trim().length > 100 || normalizedEmail.length > 254 || subject.trim().length > 150 || message.trim().length > 5000) {
    return res.status(400).json({ message: 'One or more fields exceed the allowed length.' });
  }

  try {
    await ContactMessage.create({
      name: name.trim(),
      email: normalizedEmail,
      subject: subject.trim(),
      message: message.trim(),
    });
    return res.status(201).json({ message: 'Your message has been received.' });
  } catch (error) {
    return next(error);
  }
});

export default router;
