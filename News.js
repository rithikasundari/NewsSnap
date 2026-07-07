import React from 'react';
import { Zap } from 'lucide-react';

export default function Navbar({ view, setView }) {
  return (
    <nav className="fixed top-0 w-full glass-card border-b-0 border-white/60 z-50">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setView('Feed')}
        >
          <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
            <Zap size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tight text-gradient transition-colors">newssnapapp</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-semibold">
          <button 
            onClick={() => setView('Feed')}
            className={`transition-colors relative pb-1 ${view === 'Feed' ? 'text-primary' : 'text-textMuted hover:text-textMain'}`}
          >
            Today's Top
            {view === 'Feed' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent rounded-full animate-fade-in" />}
          </button>
          <button 
            onClick={() => setView('Summarize')}
            className={`transition-colors relative pb-1 ${view === 'Summarize' ? 'text-primary' : 'text-textMuted hover:text-textMain'}`}
          >
            Summarize News
            {view === 'Summarize' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent rounded-full animate-fade-in" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
