const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  summary: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Technology', 'Sports', 'Business', 'Entertainment', 'Politics', 'General']
  },
  source: {
    name: { type: String, required: true },
    url: { type: String, required: true }
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/400x200?text=News'
  },
  publishedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('News', newsSchema);
