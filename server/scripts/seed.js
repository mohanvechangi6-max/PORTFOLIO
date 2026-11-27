import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from '../models/Project.js';
import { defaultProjects } from '../data/defaultProjects.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mohan_portfolio';
    console.log(`[Seed] Connecting to MongoDB: ${mongoUri}`);

    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('[Seed] Connected to MongoDB.');

    console.log('[Seed] Clearing existing projects...');
    await Project.deleteMany({});

    console.log('[Seed] Inserting 4 featured projects...');
    const createdProjects = await Project.insertMany(defaultProjects);

    console.log(`[Seed] Successfully seeded ${createdProjects.length} projects:`);
    createdProjects.forEach((p, idx) => {
      console.log(`  ${idx + 1}. ${p.title} (${p.technologies.join(', ')})`);
    });

    await mongoose.disconnect();
    console.log('[Seed] MongoDB connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error.message);
    process.exit(1);
  }
};

seedDatabase();
