import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout, userProfile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 md:py-6">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
        {/* Left: Brand */}
        <div className="flex justify-start">
          {isAuthenticated ? (
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-accent italic">
              EchoVerse
            </span>
          ) : (
            <NavLink to="/" className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-accent hover:text-primary transition-colors duration-500 italic">
              EchoVerse
            </NavLink>
          )}
        </div>
        
        {/* Middle: Tabs */}
        <div className="flex justify-center">
          {isAuthenticated && !isLandingPage && (
            <div className="hidden md:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-accent/50">
              <NavLink 
                to="/home" 
                className={({ isActive }) => 
                  isActive ? "text-primary border-b border-primary pb-1" : "hover:text-primary transition-colors pb-1"
                }
              >
                Home
              </NavLink>
              <NavLink 
                to="/explore" 
                className={({ isActive }) => 
                  (isActive || location.pathname.startsWith('/quote')) ? "text-primary border-b border-primary pb-1" : "hover:text-primary transition-colors pb-1"
                }
              >
                Explore
              </NavLink>
              <NavLink 
                to="/favorites" 
                className={({ isActive }) => 
                  isActive ? "text-primary border-b border-primary pb-1" : "hover:text-primary transition-colors pb-1"
                }
              >
                Favorites
              </NavLink>
            </div>
          )}
        </div>
        
        {/* Right: Actions */}
        <div className="flex items-center justify-end space-x-6">
          {!isLandingPage && !isAuthPage && (
            isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => navigate('/profile')}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors text-sm bg-white shadow-sm"
                  title="Profile Details"
                >
                  {userProfile?.icon}
                </button>
                <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-widest text-accent/50 hover:text-primary transition-colors">
                  Sign Out
                </button>
              </div>
            ) : (
              <NavLink to="/login" className="text-xs font-bold uppercase tracking-widest text-accent/50 hover:text-primary transition-colors">
                Login
              </NavLink>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
