const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  category: {
    type: String,
    required: true
  },
  riskLevel: {
    type: String,
    required: true,
    enum: ['safe', 'caution', 'avoid']
  },
  purineContent: {
    type: Number,
    required: true,
    min: 0
  },
  goutImpactScore: {
    type: Number,
    required: true,
    min: -5,
    max: 10
  },
  description: {
    type: String,
    required: true
  },
  whyItTriggersGout: {
    type: String,
    required: true
  },
  servingGuidelines: {
    type: String,
    required: true
  },
  alternatives: [{
    type: String
  }],
  nutritionalInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number
  },
  tags: [{
    type: String
  }]
}, {
  timestamps: true
});

const Food = mongoose.model('Food', foodSchema);

module.exports = Food;