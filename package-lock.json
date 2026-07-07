const express = require('express');
const router = express.Router();
const News = require('../models/News');

// Get all news, or filter by category
router.get('/', async (req, res) => {
  try {
    const category = req.query.category;
    let query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    
    // Fetch news from DB, sorted by newest first
    const newsData = await News.find(query).sort({ publishedAt: -1 }).limit(50);
    res.json(newsData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Import the summarizer utility
const { extractSummary } = require('../utils/summarize');

// POST endpoint to summarize custom text
router.post('/summarize', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: 'Text is required for summarization' });
    }
    
    // Generate summary (max ~80 words for the 60-100 range target)
    const summary = extractSummary(text, 80);
    
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ message: 'Error generating summary', error: err.message });
  }
});
// Get a single news article by ID
router.get('/:id', async (req, res) => {
  try {
    const newsItem = await News.findById(req.params.id);
    if (!newsItem) return res.status(404).json({ message: 'News not found' });
    res.json(newsItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
