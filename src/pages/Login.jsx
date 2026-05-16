import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login();
    navigate('/home');
  };
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row bg-background">
      {/* Left Side - Hero Image & Text */}
      <div className="hidden md:flex md:w-1/2 p-8 lg:p-12 flex-col justify-center space-y-8">
        <div className="relative h-64 lg:h-80 w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800" 
            alt="Typewriter" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-md mx-auto space-y-6">
          <h1 className="text-4xl lg:text-5xl font-serif leading-tight">
            Every word deserves its own gallery.
          </h1>
          <p className="text-accent/60 leading-relaxed">
            Join our curated community to save, share, and reflect on the sentences that move the world.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-8 lg:p-12 bg-white">
        <div className="w-full max-w-md space-y-8">
          {/* Tabs */}
          <div className="flex space-x-8 border-b border-gray-100">
            <button className="pb-4 text-xs font-bold uppercase tracking-widest text-primary border-b-2 border-primary">
              Login
            </button>
            <NavLink to="/signup" className="pb-4 text-xs font-bold uppercase tracking-widest text-accent/30 hover:text-accent transition-colors">
              Sign Up
            </NavLink>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-serif italic text-accent">Welcome back.</h2>
            <p className="text-sm text-accent/60">Please enter your details to access your archive.</p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-accent/40">Email Address</label>
              <input 
                type="email" 
                placeholder="julian@echoverse.com"
                className="w-full py-2 border-b border-gray-200 focus:border-primary outline-none transition-colors text-accent placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-widest text-accent/40">Password</label>
                <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-primary/60 hover:text-primary transition-colors">Forgot?</button>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full py-2 border-b border-gray-200 focus:border-primary outline-none transition-colors text-accent placeholder:text-gray-300"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-primary text-white rounded-md font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-4 text-[10px] font-bold uppercase tracking-widest text-accent/30">Or continue with</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="py-3 px-4 bg-gray-50 rounded-md text-xs font-bold text-accent/60 hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <span>Google</span>
            </button>
            <button className="py-3 px-4 bg-gray-50 rounded-md text-xs font-bold text-accent/60 hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <span>Apple</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
