const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');

// ─── POST /pay ────────────────────────────────────────────────────────────────
// Called by Price.jsx → saves payment to MongoDB → returns transactionId
router.post('/', async (req, res) => {
  const { course, price, email, upi } = req.body;

  // --- Basic validation ---
  if (!course || !price || !email || !upi) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const parsedPrice = parseFloat(price);
  if (isNaN(parsedPrice) || parsedPrice <= 0) {
    return res.status(400).json({ error: 'Price must be a positive number.' });
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  try {
    // Generate a unique transaction ID
    const transactionId = 'TXN' + Date.now() + Math.floor(Math.random() * 10000);

    // Save to MongoDB
    const payment = await Payment.create({
      transactionId,
      course,
      price: parsedPrice,
      email,
      upi,
      status: 'success',
    });

    // Simulate a slight processing delay (mirrors original server.js behavior)
    await new Promise((resolve) => setTimeout(resolve, 800));

    res.status(201).json({
      status: 'success',
      transactionId: payment.transactionId,
    });
  } catch (err) {
    console.error('Payment error:', err.message);
    res.status(500).json({ error: 'Payment processing failed. Please try again.' });
  }
});

// ─── GET /pay/history?email=user@example.com ─────────────────────────────────
// Optional: fetch all payments for a given email
router.get('/history', async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Email query parameter is required.' });
  }

  try {
    const payments = await Payment.find({ email: email.toLowerCase() }).sort({ createdAt: -1 });
    res.json({ payments });
  } catch (err) {
    console.error('History fetch error:', err.message);
    res.status(500).json({ error: 'Could not retrieve payment history.' });
  }
});

// ─── GET /pay/all ─────────────────────────────────────────────────────────────
// Optional admin route: get all payments (most recent first)
router.get('/all', async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json({ payments });
  } catch (err) {
    console.error('Admin fetch error:', err.message);
    res.status(500).json({ error: 'Could not retrieve payments.' });
  }
});

module.exports = router;
