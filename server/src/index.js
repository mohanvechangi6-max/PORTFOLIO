import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import contactRouter from './routes/contact.js';

const { CLIENT_URL } = process.env;
const MONGODB_URI = process.env.MONGODB_URI
  || (process.env.NODE_ENV === 'production' ? '' : 'mongodb://127.0.0.1:27017/mohan_portfolio');
const port = Number(process.env.PORT) || 5000;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is required. Set it in server/.env before starting the API.');
  process.exit(1);
}

const allowedOrigins = (CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.use('/api/contact', contactRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'API route not found.' });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ message: 'Request body must be valid JSON.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body is too large.' });
  }

  console.error('API request failed:', error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

try {
  await mongoose.connect(MONGODB_URI);
  app.listen(port, () => {
    console.log(`Portfolio API listening on port ${port}`);
  });
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message);
  process.exit(1);
}
