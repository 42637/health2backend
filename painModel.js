const mongoose = require('mongoose');

const painRecordSchema = new mongoose.Schema({
  meshName: {
    type: String,
    required: true,
    trim: true
  },
  anatomicalRegion: {
    type: String,
    required: true,
    trim: true
  },
  painLevel: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  painType: {
    type: String,
    enum: ['Acute', 'Chronic', 'Neuropathic', 'Referred', 'Visceral', 'Somatic', 'Other'],
    default: 'Acute'
  },
  duration: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  aiAnalysis: {
    type: Object
  },
  riskLevel: {
    type: String
  },
  suggestedStream: {
    type: String
  },
  status: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'MODIFIED_VERIFIED', 'REJECTED'],
    default: 'PENDING'
  },
  doctorNotes: {
    type: String
  },
  verifiedBy: {
    type: String
  },
  verifiedAt: {
    type: Date
  }
});

module.exports = mongoose.model('PainRecord', painRecordSchema);
