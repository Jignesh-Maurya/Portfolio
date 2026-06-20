import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-10 border-t border-white/10 relative z-20 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-2xl font-black tracking-tighter text-white">
          JM<span className="text-gradient">.</span>
        </div>
        
        <p className="text-sm text-gray-500 font-medium">
          &copy; {new Date().getFullYear()} Jignesh Maurya. Built with React & Vite.
        </p>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-400 transition-colors group"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
