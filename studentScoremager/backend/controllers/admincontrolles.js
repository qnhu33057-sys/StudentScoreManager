const User = require('../models/User');
const Score = require('../models/Score');

// GET tất cả user
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// DELETE user
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        await user.remove();
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// GET tất cả scores
exports.getScores = async (req, res) => {
    try {
        const scores = await Score.find().populate('studentId', 'fullname').populate('teacherId', 'fullname');
        res.json(scores);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// DELETE score
exports.deleteScore = async (req, res) => {
    try {
        const score = await Score.findById(req.params.id);
        if (!score) return res.status(404).json({ message: 'Score not found' });

        await score.remove();
        res.json({ message: 'Score deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};