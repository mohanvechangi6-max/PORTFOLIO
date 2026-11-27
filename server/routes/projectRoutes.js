import express from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project.js';
import { defaultProjects } from '../data/defaultProjects.js';

const router = express.Router();

// @route   GET /api/projects
// @desc    Get all portfolio projects
// @access  Public
router.get('/', async (req, res) => {
  try {
    // If MongoDB is connected and has records, return from DB
    if (mongoose.connection.readyState === 1) {
      const projects = await Project.find().sort({ order: 1, createdAt: -1 });
      if (projects && projects.length > 0) {
        return res.status(200).json({
          success: true,
          count: projects.length,
          source: 'database',
          data: projects,
        });
      }
    }

    // Fallback gracefully to default seeded dataset if DB is empty or during local setup
    return res.status(200).json({
      success: true,
      count: defaultProjects.length,
      source: 'fallback',
      data: defaultProjects,
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    // Graceful fallback so frontend never breaks
    return res.status(200).json({
      success: true,
      count: defaultProjects.length,
      source: 'fallback-on-error',
      data: defaultProjects,
    });
  }
});

export default router;
