import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('manuscript_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('manuscript_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (quote) => {
    setFavorites((prev) => {
      const isFavorite = prev.some((f) => f._id === quote._id);
      if (isFavorite) {
        return prev.filter((f) => f._id !== quote._id);
      } else {
        return [...prev, quote];
      }
    });
  };

  const isFavorite = (id) => favorites.some((f) => f._id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
