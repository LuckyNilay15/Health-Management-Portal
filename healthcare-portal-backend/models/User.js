// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true, trim: true },
  password: { type: String, required: true }, // hashed with bcrypt
  email: { type: String, unique: true, required: true, lowercase: true },
  phone: { type: String },
  role: { type: String, enum: ['PATIENT', 'DOCTOR', 'ADMIN'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
