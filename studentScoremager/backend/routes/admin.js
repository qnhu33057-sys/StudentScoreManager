const express = require('express');
const router = express.Router();
const { verifyToken, permit } = require('../middleware/auth');
const User = require('../models/User');
const Score = require('../models/Score');
const bcrypt = require('bcryptjs');

// Quản lý user
router.get('/users', verifyToken, permit('admin'), async (req, res) => {
    const users = await User.find();
    res.json(users);
});

router.post('/users', verifyToken, permit('admin'), async (req, res) => {
    try {
        const { username, password, role, fullname, email } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashed, role, fullname, email });
        await user.save();
        res.status(201).json(user);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/users/:id', verifyToken, permit('admin'), async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({ error: "User not found" });

        const { fullname, email, password, role } = req.body;
        if(password) user.password = await bcrypt.hash(password, 10);
        user.fullname = fullname || user.fullname;
        user.email = email || user.email;
        user.role = role || user.role;
        await user.save();
        res.json(user);
    } catch(err) { res.status(500).json({ error: err.message }); }
});

router.delete('/users/:id', verifyToken, permit('admin'), async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) return res.status(404).json({ error: "User not found" });
        res.json({ message: "Deleted successfully" });
    } catch(err) { res.status(500).json({ error: err.message }); }
});

// Quản lý điểm (admin CRUD tất cả)
router.get('/scores', verifyToken, permit('admin'), async (req, res) => {
    const scores = await Score.find().populate('studentId', 'fullname').populate('teacherId', 'fullname');
    res.json(scores);
});

router.delete('/scores/:id', verifyToken, permit('admin'), async (req, res) => {
    try {
        const score = await Score.findByIdAndDelete(req.params.id);
        if(!score) return res.status(404).json({ error: "Score not found" });
        res.json({ message: "Deleted successfully" });
    } catch(err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;