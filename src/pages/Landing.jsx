import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { quoteService } from '../services/quoteService';

const Landing = () => {
  const [dailyQuote, setDailyQuote] = useState({
    content: "The world is full of magic things, patiently waiting for our senses to grow sharper.",
    author: "W.B. Yeats"
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const cached = localStorage.getItem('dailyQuote');
        
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.date === today) {
            setDailyQuote({
              content: parsed.content,
              author: parsed.author
            });
            setLoading(false);
            return;
          }
        }

        const res = await quoteService.getRandomQuote();
        if (res.data && res.data.content) {
          const newQuote = {
            content: res.data.content,
            author: res.data.author || "Unknown"
          };
          setDailyQuote(newQuote);
          localStorage.setItem('dailyQuote', JSON.stringify({
            ...newQuote,
            date: today
          }));
        }
      } catch (err) {
        console.error("Failed to fetch daily quote", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuote();
  }, []);

  return (
    <div className="h-[calc(100vh-80px)] bg-[#FAF9F6] relative overflow-hidden flex flex-col justify-center items-center px-6">
      
      {/* Faint Dot Background Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      ></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center max-h-full py-8">
        
        {/* Subtitle */}
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#C18C7E] mb-4 md:mb-6 shrink-0">
          Manuscript of the Day
        </span>

        {/* Quote */}
        <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'} flex flex-col items-center justify-center flex-1 min-h-0`}>
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-[#1A1A1A] leading-tight tracking-tight italic mb-6 max-w-4xl mx-auto line-clamp-6 px-4">
            "{dailyQuote.content}"
          </h1>
          
          {/* Author */}
          <div className="flex items-center justify-center space-x-4 shrink-0">
            <div className="w-8 h-[1px] bg-[#1A1A1A]/30"></div>
            <span className="text-base md:text-lg text-[#1A1A1A]/80 font-serif italic">
              {dailyQuote.author}
            </span>
          </div>
        </div>

        {/* Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center mt-8 md:mt-12 shrink-0">
          <button 
            onClick={() => navigate('/signup')}
            className="px-8 py-3 md:px-10 md:py-4 bg-primary text-white text-sm font-bold tracking-widest uppercase rounded-sm shadow-xl shadow-primary/20 hover:opacity-90 transition-all"
          >
            Get Started
          </button>
        </div>

      </div>
    </div>
  );
};

export default Landing;
