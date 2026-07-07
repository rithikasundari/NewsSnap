import React from 'react';
import { ExternalLink, Clock, ChevronRight } from 'lucide-react';

export default function NewsCard({ article }) {
  // Format Date gracefully
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <article className="glass-card rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 group flex flex-col md:flex-row relative">
      <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />
      <div className="md:w-2/5 h-56 md:h-auto overflow-hidden relative">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 left-4 bg-black/30 backdrop-blur-md text-white text-xs px-4 py-1.5 rounded-full font-semibold shadow-lg border border-white/20">
          {article.category}
        </div>
      </div>
      
      <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between relative bg-white/40 backdrop-blur-sm z-0">
        <div>
          <div className="flex items-center gap-3 text-xs text-textMuted mb-4 font-medium">
            <span className="font-bold text-primary uppercase tracking-wider">{article.source.name}</span>
            <span className="w-1 h-1 rounded-full bg-textMuted/40"></span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-primary/70" />
              {formattedDate}
            </span>
          </div>
          
          <h2 className="text-xl md:text-2xl font-display font-bold leading-tight mb-3 text-textMain group-hover:text-primary transition-colors">
            {article.title}
          </h2>
          
          <p className="text-textMuted text-sm md:text-base leading-relaxed mb-6 line-clamp-3">
            {article.summary}
          </p>
        </div>
        
        <div className="mt-auto">
          <a 
            href={article.source.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white bg-textMain hover:bg-primary font-medium text-sm transition-all duration-300 px-5 py-2.5 rounded-xl group/link shadow-md hover:shadow-primary/30"
          >
            Read full article 
            <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </article>
  );
}
