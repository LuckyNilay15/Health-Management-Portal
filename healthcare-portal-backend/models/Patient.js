// models/Patient.js
const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  age: { type: Number },
  gender: { type: String },
  blood_group: { type: String }
});

module.exports = mongoose.model('Patient', patientSchema);
