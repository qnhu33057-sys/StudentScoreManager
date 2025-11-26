const express = require('express');
const router = express.Router();
const { verifyToken, permit } = require('../middleware/auth');
const Score = require('../models/Score');

// Lấy điểm của chính mình
router.get('/scores', verifyToken, permit('student'), async (req, res) => {
    try {
        const scores = await Score.find({ studentId: req.user.id }).populate('teacherId', 'fullname');
        res.json(scores);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;