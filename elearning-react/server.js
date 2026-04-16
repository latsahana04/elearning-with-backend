// server.js — UNCHANGED from your original
// Run this separately: node server.js
// Vite (npm run dev) forwards /pay requests here automatically

const express = require('express');
const app = express();

app.use(express.json());

app.listen(3000, () => {
    console.log("Backend running on http://localhost:3000");
});

app.post('/pay', (req, res) => {
    const { course, price, email, upi } = req.body;

    setTimeout(() => {
        res.json({
            status: "success",
            transactionId: "TXN" + Math.floor(Math.random() * 1000000)
        });
    }, 1500);
});
