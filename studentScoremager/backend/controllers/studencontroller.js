const Score = require('../models/Score');
const User = require('../models/User');

// GET scores của student
exports.getMyScores = async (req, res) => {
    try {
        const studentId = req.user.id; // lấy từ JWT
        const scores = await Score.find({ studentId }).populate('teacherId', 'fullname');
        res.json(scores);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// GET thông tin cá nhân student
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};