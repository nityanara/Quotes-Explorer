import React from 'react';
import { useAuth } from '../context/AuthContext';

const ICONS = ['🕊️', '🦋', '✨', '🌙', '🍃', '🖋️', '🗝️', '🕰️', '🕯️', '🌸', '🌊', '📖'];

const Profile = () => {
  const { userProfile, updateProfile } = useAuth();

  return (
    <div className="bg-background min-h-[calc(100vh-80px)] pb-20">
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">Your Identity</span>
          <h1 className="text-4xl md:text-5xl font-serif text-accent italic">Profile Details</h1>
        </div>

        {/* Current Details */}
        <div className="bg-white p-8 md:p-12 rounded-sm border border-gray-100 shadow-sm flex flex-col items-center mb-16 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          
          <div className="w-24 h-24 rounded-full border-2 border-primary/20 flex items-center justify-center text-4xl bg-[#F9F6F4] mb-6 shadow-inner">
            {userProfile?.icon}
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-serif text-accent">{userProfile?.name}</h2>
            <p className="text-sm font-bold tracking-widest text-accent/40 uppercase">{userProfile?.email}</p>
          </div>
        </div>

        {/* Avatar Selection */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-xl font-serif text-accent italic mb-2">Choose Your Avatar</h3>
            <p className="text-xs font-bold uppercase tracking-widest text-accent/40">Select a symbol that resonates with you</p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6">
            {ICONS.map(icon => (
              <button
                key={icon}
                onClick={() => updateProfile({ icon })}
                className={`aspect-square rounded-full flex items-center justify-center text-2xl md:text-3xl transition-all duration-300 ${
                  userProfile?.icon === icon
                    ? 'bg-white border-2 border-primary shadow-md transform scale-110'
                    : 'bg-white border border-gray-100 hover:border-primary/50 hover:shadow-sm text-accent/60'
                }`}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
