import React, { useState } from 'react';
import axios from 'axios';
import { Loader2, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

export default function SummarizeTool() {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      setError('Please paste an article to summarize.');
      return;
    }
    
    // Quick check if text is too short
    if (inputText.split(/\s+/).length < 20) {
      setError('Text is too short to summarize. Please paste a full article.');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL 
        ? `${import.meta.env.VITE_API_BASE_URL}/api/news/summarize`
        : '/api/news/summarize';
      const res = await axios.post(apiUrl, { text: inputText });
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
      setError('Failed to generate summary. The server might be down.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setSummary('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto w-full animate-fade-in pb-12">
      <div className="mb-10 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl mb-6 text-primary shadow-inner">
          <Sparkles size={32} className="animate-float" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-textMain mb-4 tracking-tight">
          AI <span className="text-gradient">Summarizer</span>
        </h1>
        <p className="text-textMuted max-w-xl mx-auto text-lg">
          Paste any long news article, essay, or text below. Our algorithm will extract the most important points into a quick 60-100 word summary.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-10 mb-8 relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
        <div className="flex items-center justify-between mb-6">
          <label htmlFor="article-text" className="font-semibold text-textMain flex items-center gap-2 text-lg">
            <FileText size={20} className="text-primary" />
            Paste Your Article
          </label>
          <span className="text-xs font-bold text-textMuted bg-gray-100/80 px-3 py-1.5 rounded-full border border-borderLight">
            {inputText.split(/\s+/).filter(word => word.length > 0).length} words
          </span>
        </div>
        
        <textarea
          id="article-text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste your long text here..."
          className="w-full h-64 p-5 rounded-2xl border border-borderLight bg-white/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-y text-textMain placeholder:text-gray-400 mb-4 shadow-inner"
        />
        
        {error && <p className="text-red-500 text-sm mb-4 font-semibold px-2">{error}</p>}
        
        <div className="flex gap-4 justify-end mt-2">
          <button 
            onClick={handleClear}
            className="px-6 py-3 rounded-xl font-semibold text-textMuted hover:text-textMain hover:bg-gray-100/80 transition-colors"
          >
            Clear
          </button>
          <button 
            onClick={handleSummarize}
            disabled={loading || !inputText.trim()}
            className="px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
            {loading ? 'Summarizing...' : 'Summarize Text'}
          </button>
        </div>
      </div>

      {summary && (
        <div className="glass-card rounded-3xl p-6 md:p-10 border border-primary/20 relative overflow-hidden animate-fade-in mt-8">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-accent"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <CheckCircle2 size={24} className="text-primary" />
            </div>
            <h2 className="text-2xl font-display font-bold text-textMain">Your Summary</h2>
          </div>
          <div className="p-6 md:p-8 bg-white/60 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm">
             <p className="text-textMain leading-relaxed text-lg md:text-xl font-medium">
              {summary}
            </p>
          </div>
         
          <div className="mt-6 flex justify-between items-center text-sm font-semibold">
             <span className="text-textMuted">Original: {inputText.split(/\s+/).filter(w => w.length>0).length} words</span>
             <span className="text-white bg-gradient-to-r from-primary to-accent px-4 py-1.5 rounded-full shadow-sm">Reduced to {summary.split(/\s+/).filter(w => w.length>0).length} words</span>
          </div>
        </div>
      )}
    </div>
  );
}
