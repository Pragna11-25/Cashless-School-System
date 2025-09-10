const mongoose = require('mongoose');

const parentSchema = new mongoose.Schema({
  parentId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  children: [{
    type: String // Array of student IDs
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Parent', parentSchema);
