import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import CategoryFilter from './CategoryFilter';
import NewsFeed from './NewsFeed';
import SummarizeTool from './SummarizeTool';

import { mockData } from './mockData';

const API_URL = import.meta.env.VITE_API_BASE_URL 
  ? `${import.meta.env.VITE_API_BASE_URL}/api/news` 
  : '/api/news';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [view, setView] = useState('Feed'); // 'Feed' or 'Summarize'

  useEffect(() => {
    fetchNews(activeCategory);
  }, [activeCategory]);

  const fetchNews = async (category) => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL, { params: { category } });
      setNews(res.data);
    } catch (err) {
      console.error("Error fetching news:", err.message);
      // Fallback local mock data
      const filtered = category === 'All' ? mockData : mockData.filter(n => n.category === category);
      setNews(filtered);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 flex flex-col relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <Navbar view={view} setView={setView} />
      <main className="flex-grow container mx-auto px-4 md:px-8 mt-28 z-10">
        {view === 'Feed' ? (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-textMain mb-4 tracking-tight">
                Stay <span className="text-gradient">Informed</span>
              </h1>
              <p className="text-textMuted text-lg">Quick, 60-100 word summaries of the day's top events.</p>
            </div>
            <CategoryFilter 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory} 
            />
            <NewsFeed news={news} loading={loading} />
          </div>
        ) : (
          <SummarizeTool />
        )}
      </main>
    </div>
  );
}

export default App;
