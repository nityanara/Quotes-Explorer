import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { quoteService } from '../services/quoteService';

const Home = () => {
  const [dailyQuote, setDailyQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDailyQuote = async () => {
      try {
        const response = await quoteService.getRandomQuote();
        setDailyQuote(response.data);
      } catch (error) {
        console.error('Error fetching daily quote:', error);
        // Fallback for UI if API fails
        setDailyQuote({
          content: "The world is full of magic things, patiently waiting for our senses to grow sharper.",
          author: "W.B. Yeats"
        });
      } finally {
        setLoading(false);
      }
    };
    fetchDailyQuote();
  }, []);

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Hero Section */}
        <section className="text-center py-20 md:py-28 space-y-12 border-b border-gray-100">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">Manuscript of the Day</span>
          
          <div className="max-w-4xl mx-auto">
            {loading ? (
              <div className="space-y-6 animate-pulse">
                <div className="h-12 bg-gray-100 rounded-lg w-3/4 mx-auto"></div>
                <div className="h-12 bg-gray-100 rounded-lg w-1/2 mx-auto"></div>
                <div className="h-6 bg-gray-50 rounded-lg w-1/4 mx-auto mt-8"></div>
              </div>
            ) : (
              <div className="space-y-8">
                <h1 className="text-4xl md:text-6xl font-serif italic leading-tight text-accent max-w-4xl mx-auto px-4">
                  "{dailyQuote?.content || "The world is full of magic things, patiently waiting for our senses to grow sharper."}"
                </h1>
                <p className="text-lg font-serif text-accent/50">— {dailyQuote?.author || "W.B. Yeats"}</p>
              </div>
            )}
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
            <NavLink 
              to="/explore" 
              className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-md font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
            >
              Explore the Collection
            </NavLink>
          </div>
        </section>


        {/* Daily Gallery Section */}
        <section className="py-12 border-t border-gray-100">
          <div className="flex justify-between items-end mb-10">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Daily Gallery</span>
              <h2 className="text-3xl font-serif text-accent italic">Visual Resonances</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Gallery Item 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=600" alt="Light ray" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <p className="text-sm font-serif text-accent italic text-center px-4">"Light is the shadow of God."</p>
            </div>
            
            {/* Gallery Item 2 */}
            <div className="group cursor-pointer mt-0 lg:mt-8">
              <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=600" alt="Nature" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <p className="text-sm font-serif text-accent italic text-center px-4">"Freedom is what we do with what is done to us."</p>
            </div>

            {/* Gallery Item 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600" alt="Letters" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <p className="text-sm font-serif text-accent italic text-center px-4">"Archive your soul, for history's sake."</p>
            </div>

            {/* Gallery Item 4 */}
            <div className="group cursor-pointer mt-0 lg:mt-8">
              <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=600" alt="Field" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <p className="text-sm font-serif text-accent italic text-center px-4">"Nature never hurries, yet everything is accomplished."</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
