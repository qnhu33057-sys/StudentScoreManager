const express = require('express');
const router = express.Router();
const { verifyToken, permit } = require('../middleware/auth');
const Score = require('../models/Score');

// Thêm điểm cho học sinh
router.post('/scores', verifyToken, permit('teacher'), async (req, res) => {
    try {
        const { studentId, subject, score } = req.body;
        const newScore = new Score({ studentId, subject, score, teacherId: req.user.id });
        await newScore.save();
        res.status(201).json(newScore);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

// Sửa điểm
router.put('/scores/:id', verifyToken, permit('teacher'), async (req, res) => {
    try {
        const score = await Score.findOne({ _id: req.params.id, teacherId: req.user.id });
        if(!score) return res.status(404).json({ error: "Score not found" });

        const { subject, score: newScore } = req.body;
        score.subject = subject || score.subject;
        score.score = newScore || score.score;
        await score.save();
        res.json(score);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

// Xóa điểm
router.delete('/scores/:id', verifyToken, permit('teacher'), async (req, res) => {
    try {
        const score = await Score.findOneAndDelete({ _id: req.params.id, teacherId: req.user.id });
        if(!score) return res.status(404).json({ error: "Score not found" });
        res.json({ message: "Deleted successfully" });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

// Xem tất cả điểm học sinh của chính mình
router.get('/scores', verifyToken, permit('teacher'), async (req, res) => {
    try {
        const scores = await Score.find({ teacherId: req.user.id }).populate('studentId', 'fullname');
        res.json(scores);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;