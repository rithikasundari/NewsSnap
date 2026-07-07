import React from 'react';

const CATEGORIES = ['All', 'Technology', 'Sports', 'Business', 'Entertainment', 'Politics'];

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex overflow-x-auto gap-3 pb-4 mb-8 hide-scrollbar scroll-smooth">
      {CATEGORIES.map(category => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-6 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-all duration-300 ${
            activeCategory === category 
              ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30 scale-105' 
              : 'glass-card text-textMuted hover:text-textMain hover:border-primary/30'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
