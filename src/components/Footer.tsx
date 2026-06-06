import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Isra Khalfa. All rights reserved.
        </div>
        
        <div className="font-display font-bold text-xl tracking-tight text-white">
          IK<span className="text-primary-500">.</span>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
