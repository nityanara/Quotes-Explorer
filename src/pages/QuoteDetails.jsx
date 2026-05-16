import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const QuoteDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const quote = location.state?.quote;

  if (!quote) {
    return (
      <div className="bg-background min-h-screen pb-20 flex flex-col items-center justify-center">
        <p className="text-xl font-serif text-accent/50 italic mb-6">Quote not found.</p>
        <button 
          onClick={() => navigate('/explore')}
          className="px-8 py-3 bg-white border border-gray-200 text-accent/60 text-xs font-bold uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-all flex items-center"
        >
          <svg className="w-4 h-4 mr-2 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          Back to Explore
        </button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-[calc(100vh-80px)] flex flex-col">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col flex-1 w-full">
        
        {/* Back Navigation */}
        <button 
          onClick={() => navigate('/explore')}
          className="text-accent/50 hover:text-primary transition-colors flex items-center text-xs font-bold uppercase tracking-widest group shrink-0"
        >
          <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Explore
        </button>

        {/* Quote Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 animate-fade-in py-8">
          {quote.category && (
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold shrink-0">
              {quote.category}
            </span>
          )}
          
          <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-accent italic leading-snug md:leading-tight max-w-4xl px-4">
            "{quote.content}"
          </h1>
          
          <div className="flex items-center justify-center space-x-4 shrink-0 mt-8">
            <div className="w-12 h-[1px] bg-gray-300"></div>
            <p className="text-base md:text-lg font-serif text-accent/60">
              {quote.author}
            </p>
            <div className="w-12 h-[1px] bg-gray-300"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuoteDetails;
