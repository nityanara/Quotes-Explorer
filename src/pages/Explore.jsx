import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quoteService } from '../services/quoteService';
import { useFavorites } from '../context/FavoritesContext';

// Valid API Ninjas categories curated for EchoVerse
const CATEGORIES = [
  'All Perspectives', 'Success', 'Life', 'Knowledge', 'Art', 
  'Courage', 'Experience', 'Hope', 'Inspirational', 'Leadership'
];

const Explore = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Perspectives');
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const [allQuotes, setAllQuotes] = useState([]);

  const fetchQuotes = async (category, append = false) => {
    try {
      setLoading(true);
      
      const categoryParam = category === 'All Perspectives' ? '' : category.toLowerCase();
      
      // Fetch from API Ninjas
      const res = await quoteService.getNinjaQuotes(categoryParam, 10);
      
      if (!Array.isArray(res.data)) {
        setLoading(false);
        return;
      }
      
      const normalizedQuotes = res.data.map((q) => {
        const quoteContent = q.quote || q.content || '';
        const author = q.author || '';
        const deterministicId = `ninja-${encodeURIComponent(quoteContent.substring(0, 30))}-${encodeURIComponent(author.substring(0, 10))}`;
        
        return {
          _id: deterministicId,
          content: quoteContent || 'No quote content provided',
          author: author || 'Unknown',
          category: q.category || categoryParam
        };
      });

      setAllQuotes(prev => {
        const uniqueMap = new Map();
        if (append) {
          prev.forEach(q => uniqueMap.set(q._id, q));
        }
        normalizedQuotes.forEach(q => uniqueMap.set(q._id, q));
        return Array.from(uniqueMap.values());
      });
    } catch (err) {
      console.error('Error fetching ninja quotes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes(activeCategory);
  }, [activeCategory]);

  const displayedQuotes = allQuotes.filter(quote => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      quote.content.toLowerCase().includes(query) ||
      quote.author.toLowerCase().includes(query) ||
      (quote.category && quote.category.toLowerCase().includes(query))
    );
  });

  const handleCategoryClick = (cat) => {
    if (activeCategory !== cat) {
      setActiveCategory(cat);
      setSearchQuery('');
    }
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <section className="text-center py-16 space-y-8">
          <h1 className="text-5xl md:text-6xl font-serif text-accent font-bold">Seek the Word.</h1>
          
          <div className="max-w-2xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Search by author, theme, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-4 px-6 pr-12 rounded-sm border border-gray-200 focus:border-primary outline-none transition-colors text-sm text-accent placeholder:text-gray-400 bg-white"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-6 max-w-4xl mx-auto">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                onClick={() => handleCategoryClick(cat)}
                className={`px-6 py-2 rounded-sm text-xs font-bold transition-colors ${
                  activeCategory === cat && !searchQuery
                    ? 'bg-[#7D5A50] text-white border border-[#7D5A50]' 
                    : 'bg-white text-accent/60 border border-gray-100 hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Masonry-style Grid */}
        <section className="py-8">
          {loading && allQuotes.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-100 rounded-sm"></div>
              ))}
            </div>
          ) : (
            <div className="columns-1 md:columns-2 gap-8 md:gap-12 pb-8">
              {displayedQuotes.map((quote, idx) => (
                <div 
                  key={quote._id + idx} 
                  onClick={() => navigate(`/quote/${quote._id}`, { state: { quote } })}
                  className={`break-inside-avoid relative p-8 group mb-8 md:mb-12 inline-block w-full cursor-pointer hover:bg-gray-50 transition-colors ${
                    idx % 3 === 0 ? 'bg-[#F9F6F4] rounded-sm' : '' 
                  }`}
                >
                  <h3 className={`font-serif text-accent mb-6 ${
                    idx % 2 === 0 ? 'text-2xl md:text-3xl italic' : 'text-xl md:text-2xl'
                  }`}>
                    "{quote.content}"
                  </h3>
                  
                  <div className="flex justify-between items-end mt-8">
                    <div>
                      {quote.category && (
                        <span className="block text-[9px] uppercase tracking-widest text-accent/40 font-bold mb-1">
                          {quote.category}
                        </span>
                      )}
                      <span className="text-xs font-bold text-primary">{quote.author}</span>
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(quote);
                      }}
                      className="text-primary/40 hover:text-primary transition-colors focus:outline-none"
                    >
                      {isFavorite(quote._id) ? (
                         <svg className="w-5 h-5 text-primary fill-current" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      ) : (
                         <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Load More */}
        {allQuotes.length > 0 && !loading && (
          <div className="flex justify-center pt-16">
            <button 
              onClick={() => fetchQuotes(activeCategory, true)}
              className="px-8 py-3 bg-white border border-gray-200 text-accent/60 text-xs font-bold uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-all flex items-center"
            >
              Continue Exploring
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        )}
        
        {loading && allQuotes.length > 0 && (
          <div className="flex justify-center pt-16">
            <span className="text-xs uppercase tracking-widest text-accent/40 font-bold">Loading more...</span>
          </div>
        )}

        {displayedQuotes.length === 0 && !loading && allQuotes.length > 0 && (
          <div className="text-center py-20">
            <p className="text-accent/50 font-serif italic text-lg mb-6">No quotes matched your search.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Explore;
