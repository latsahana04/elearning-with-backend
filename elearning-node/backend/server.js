// backend/server.js
// Run: node server.js  (or: npm run dev  for nodemon auto-restart)
// Vite dev server proxies  /pay  →  http://localhost:3000/pay  automatically.

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const payRouter = require('./routes/pay');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/elearning';

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());            // Allow requests from Vite dev server
app.use(express.json());    // Parse JSON request bodies

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/pay', payRouter);

// Health-check (optional — useful for deployment platforms)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// ─── Connect to MongoDB, then start server ────────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected:', MONGO_URI);
    app.listen(PORT, () => {
      console.log(`🚀 Backend running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
