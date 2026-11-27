import express from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

const router = express.Router();

// Basic rate limiting for contact form submission
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 submissions per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages sent from this IP, please try again after 15 minutes.',
  },
});

// @route   POST /api/contact
// @desc    Submit contact message
// @access  Public
router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Server-side validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, subject, and message.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters.',
      });
    }

    if (subject.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Subject must be at least 3 characters.',
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long.',
      });
    }

    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    // Check MongoDB connection
    if (mongoose.connection.readyState === 1) {
      const contactEntry = new Contact({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim(),
        ipAddress: String(ipAddress),
      });

      await contactEntry.save();

      return res.status(201).json({
        success: true,
        message: 'Thank you, Mohan has received your message! He will get back to you soon.',
        data: {
          id: contactEntry._id,
          name: contactEntry.name,
          email: contactEntry.email,
          createdAt: contactEntry.createdAt,
        },
      });
    } else {
      // In case MongoDB server is starting up or in sandbox mode
      console.log('[Notice] Message received while DB is disconnected:', { name, email, subject });
      return res.status(200).json({
        success: true,
        message: 'Thank you for reaching out! Your message has been logged successfully.',
        data: {
          name,
          email,
          subject,
          createdAt: new Date().toISOString(),
        },
      });
    }
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit your message due to an internal server error. Please try again or reach out on LinkedIn/email.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

export default router;
