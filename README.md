import React from 'react';
import NewsCard from './NewsCard';

export default function NewsFeed({ news, loading }) {
  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="animate-pulse bg-surface rounded-2xl h-64 border border-borderLight"></div>
        ))}
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="text-center py-20 text-textMuted">
        <p className="text-xl">No news found for this category.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {news.map(article => (
        <NewsCard key={article._id || article.title} article={article} />
      ))}
    </div>
  );
}
