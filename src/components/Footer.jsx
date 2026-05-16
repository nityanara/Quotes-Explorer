import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <h3 className="font-serif font-bold text-lg">EchoVerse</h3>
          <p className="text-xs text-accent/40 mt-1 uppercase tracking-widest">
            © 2024 ECHOVERSE. ALL RIGHTS RESERVED.
          </p>
        </div>

        
        <div className="flex space-x-8 text-xs uppercase tracking-widest font-medium text-accent/60">
          <a href="#" className="hover:text-primary transition-colors">Journal</a>
          <a href="#" className="hover:text-primary transition-colors">Archive</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
