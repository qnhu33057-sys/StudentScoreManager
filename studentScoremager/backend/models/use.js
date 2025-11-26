const mongoose = require('./db');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: { type: String, unique: true },
    password: { type: String },
    role: { type: String, enum: ['admin','teacher','student'], required: true },
    fullname: String,
    email: String
});

module.exports = mongoose.model('User', userSchema);
