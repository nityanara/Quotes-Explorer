import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth_status') === 'true';
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('user_profile');
    return saved ? JSON.parse(saved) : { name: 'Reader', email: 'reader@echoverse.com', icon: '🕊️' };
  });

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('auth_status', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('auth_status');
    // We intentionally keep the userProfile to remember their avatar next time, or we could clear it. 
    // Let's keep it for a personalized return experience.
  };

  const updateProfile = (updates) => {
    setUserProfile(prev => {
      const newProfile = { ...prev, ...updates };
      localStorage.setItem('user_profile', JSON.stringify(newProfile));
      return newProfile;
    });
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, userProfile, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
