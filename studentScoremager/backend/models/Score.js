const mongoose = require('./db');
const Schema = mongoose.Schema;

const scoreSchema = new Schema({
    studentId: { type: Schema.Types.ObjectId, ref: 'User' },
    subject: String,
    score: Number,
    teacherId: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Score', scoreSchema);
