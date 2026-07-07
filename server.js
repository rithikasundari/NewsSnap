require('dotenv').config();
const mongoose = require('mongoose');
const News = require('./models/News');

const mockNews = [
  {
    title: "Quantum Computing Breakthrough Unveiled",
    summary: "Researchers have achieved a significant milestone in quantum computing, demonstrating a new error-correction method that dramatically increases the stability of qubits. This advancement brings us one step closer to practical quantum computers capable of solving complex problems currently impossible for classical systems.",
    category: "Technology",
    source: { name: "Tech Daily", url: "https://example.com/tech1" },
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop",
    publishedAt: new Date()
  },
  {
    title: "Global Markets Rally on Inflation Data",
    summary: "Stock markets around the world experienced strong gains today following reports of cooler-than-expected inflation data. The optimistic sentiment suggests that central banks might soon pause interest rate hikes, providing relief to investors and spurring a widespread rally across various sectors.",
    category: "Business",
    source: { name: "Financial Times", url: "https://example.com/biz1" },
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    publishedAt: new Date(Date.now() - 3600000)
  },
  {
    title: "Championship Finals: Underdog Team Takes The Cup",
    summary: "In a stunning upset, the city's underdog team captured the league championship cup last night. Overcoming a two-point deficit in the final minutes, they executed a perfect strategy to secure a historic victory, sending fans into a frenzy of celebration.",
    category: "Sports",
    source: { name: "Sports Network", url: "https://example.com/sports1" },
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
    publishedAt: new Date(Date.now() - 7200000)
  },
  {
    title: "AI Regulation Act Passed in Parliament",
    summary: "Lawmakers have officially passed the comprehensive AI Regulation Act, setting strict guidelines on the development and deployment of artificial intelligence systems. The new laws focus on transparency, ethical considerations, and user data protection, sparking intense debate among tech leaders.",
    category: "Politics",
    source: { name: "Capitol News", url: "https://example.com/pol1" },
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbdfdef?w=600&h=400&fit=crop",
    publishedAt: new Date(Date.now() - 86400000)
  },
  {
    title: "Major Blockbuster Breaks Weekend Box Office Records",
    summary: "The highly anticipated summer blockbuster has shattered all previous weekend box office records, taking in over $250 million globally. Critics are praising its stunning visual effects and compelling narrative, predicting it will dominate the box office for weeks to come.",
    category: "Entertainment",
    source: { name: "Hollywood Insider", url: "https://example.com/ent1" },
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop",
    publishedAt: new Date(Date.now() - 172800000)
  },
  {
    title: "New Lightweight Electric Vehicle Announced",
    summary: "A leading automotive startup has revealed its latest lightweight electric vehicle (EV), promising an incredible range of 500 miles on a single charge. The vehicle uses advanced battery technology and aerodynamic design, aiming to make affordable EVs a reality for everyday consumers.",
    category: "Technology",
    source: { name: "Auto World", url: "https://example.com/tech2" },
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop",
    publishedAt: new Date(Date.now() - 259200000)
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/newssnap')
  .then(async () => {
    console.log('MongoDB connected. Seeding data...');
    // Clear existing data
    await News.deleteMany({});
    
    // Insert mock data
    await News.insertMany(mockNews);
    console.log('Mock news data seeded successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('Error seeding data:', err);
    process.exit(1);
  });
