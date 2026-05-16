import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { NavLink } from 'react-router-dom';

const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <section className="text-center py-16 md:py-20 border-b border-gray-200/50 mb-12 flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl font-serif text-accent font-bold mb-6">The Curated Archive.</h1>
          <p className="text-accent/60 leading-relaxed max-w-xl text-lg font-serif italic">
            A personal sanctuary of thoughts and reflections. These are the words that moved you, collected for quiet moments of revisit.
          </p>
        </section>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-accent/50 text-xl font-serif italic mb-8">Your archive is currently empty.</p>
            <NavLink 
              to="/explore" 
              className="inline-block px-8 py-3 bg-white border border-gray-200 text-accent text-xs font-bold uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-all"
            >
              Start Exploring
            </NavLink>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 pb-12">
            {favorites.map((quote, idx) => {
              // Determine card style based on index to create variety
              const styleType = idx % 4;
              let cardClasses = "relative break-inside-avoid inline-block w-full mb-8 rounded-sm p-10 group transition-all hover:shadow-md ";
              
              if (styleType === 0) {
                // Large text card, white bg
                cardClasses += "bg-white border border-gray-100";
              } else if (styleType === 1) {
                // Image card (mocked with green bg for UI similarity)
                cardClasses += "bg-[#4A5D52] text-white flex flex-col justify-end min-h-[300px]";
              } else if (styleType === 2) {
                // Colored bg card
                cardClasses += "bg-[#F5EBE9] border border-[#E8D9D6]";
              } else {
                // Minimal white card
                cardClasses += "bg-white border border-gray-100 text-center";
              }

              return (
                <div key={quote._id} className={cardClasses}>
                  
                  {/* Remove Favorite Button */}
                  <button 
                    onClick={() => toggleFavorite(quote)}
                    className={`absolute top-6 right-6 p-2 rounded-full z-10 transition-colors ${
                      styleType === 1 ? 'text-white/70 hover:text-white' : 'text-primary/70 hover:text-primary bg-white/50'
                    }`}
                    title="Remove from favorites"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </button>

                  {/* Card Content based on style */}
                  {styleType === 0 && (
                    <>
                      <span className="block text-[9px] uppercase tracking-widest text-primary font-bold mb-6">
                        Reflections on {quote.category || 'Life'}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-serif italic text-accent leading-tight mb-8">
                        "{quote.content}"
                      </h3>
                      <div className="flex items-center">
                        <div className="w-8 h-[1px] bg-gray-200 mr-4"></div>
                        <span className="text-xs font-bold text-accent">{quote.author}</span>
                      </div>
                    </>
                  )}

                  {styleType === 1 && (
                    <div className="relative z-10 mt-auto">
                      <h3 className="text-2xl font-serif italic mb-4 leading-tight">
                        "{quote.content}"
                      </h3>
                      <span className="text-xs text-white/70 font-bold uppercase tracking-widest">
                        {quote.author}
                      </span>
                    </div>
                  )}

                  {styleType === 2 && (
                    <>
                      <div className="text-primary/30 mb-4 font-serif text-6xl leading-none h-8">"</div>
                      <h3 className="text-2xl font-serif text-[#7D5A50] mb-8 leading-relaxed">
                        "{quote.content}"
                      </h3>
                      <div className="flex items-center text-xs text-[#7D5A50]/70">
                        <span className="mr-2">—</span>
                        <span>{quote.author}</span>
                      </div>
                    </>
                  )}

                  {styleType === 3 && (
                    <div className="py-6">
                      <div className="text-primary mx-auto mb-6 flex justify-center">
                         <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                      </div>
                      <h3 className="text-xl md:text-2xl font-serif text-accent mb-8 leading-snug">
                        "{quote.content}"
                      </h3>
                      <div className="inline-block border-t border-gray-200 pt-4 px-4 text-[10px] uppercase tracking-widest text-accent/50 italic">
                        Collections / 2024
                      </div>
                    </div>
                  )}
                  
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default Favorites;
