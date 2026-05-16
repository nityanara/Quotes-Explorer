import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignUp = () => {
  const navigate = useNavigate();
  const { login, updateProfile } = useAuth();
  
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save the user details to the profile (except password)
    if (name || email) {
      updateProfile({
        name: name || 'Reader',
        email: email || 'reader@echoverse.com'
      });
    }

    login();
    navigate('/home');
  };
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row bg-background">
      {/* Left Side - Hero Image & Text */}
      <div className="hidden md:flex md:w-1/2 p-8 lg:p-12 flex-col justify-center space-y-8">
        <div className="relative h-64 lg:h-80 w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800" 
            alt="Writing" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-md mx-auto space-y-6">
          <h1 className="text-4xl lg:text-5xl font-serif leading-tight">
            Your collection begins with a single word.
          </h1>
          <p className="text-accent/60 leading-relaxed">
            Join thousands of curators who save and reflect on the world's most resonant manuscripts.
          </p>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-8 lg:p-12 bg-white">
        <div className="w-full max-w-md space-y-6">
          {/* Tabs */}
          <div className="flex space-x-8 border-b border-gray-100">
            <NavLink to="/login" className="pb-4 text-xs font-bold uppercase tracking-widest text-accent/30 hover:text-accent transition-colors">
              Login
            </NavLink>
            <button className="pb-4 text-xs font-bold uppercase tracking-widest text-primary border-b-2 border-primary">
              Sign Up
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-serif italic text-accent">Create an account.</h2>
            <p className="text-sm text-accent/60">Start your curated collection today.</p>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-accent/40">Full Name</label>
              <input 
                type="text" 
                placeholder="Julian Manuscript"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-2 border-b border-gray-200 focus:border-primary outline-none transition-colors text-accent placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-accent/40">Email Address</label>
              <input 
                type="email" 
                placeholder="julian@echoverse.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-2 border-b border-gray-200 focus:border-primary outline-none transition-colors text-accent placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-accent/40">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full py-2 border-b border-gray-200 focus:border-primary outline-none transition-colors text-accent placeholder:text-gray-300"
              />
            </div>

            <button type="submit" className="w-full py-4 mt-2 bg-primary text-white rounded-md font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Create Account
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

export default SignUp;
