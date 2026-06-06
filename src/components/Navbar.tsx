import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Gallery', href: '/videos' },
    { name: 'Experience', href: '/#experience' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 pt-4 px-6 ${scrolled ? 'pt-4' : 'pt-8'}`}
      >
        <div className={`max-w-7xl mx-auto transition-all duration-300 ${scrolled ? 'glass-panel rounded-full px-6 py-4 border-white/10' : 'bg-transparent px-2 py-0 border-transparent border'}`}>
          <div className="flex items-center justify-between">
            <a href="/#home" className="text-xl font-display font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent italic">
              IK
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
               <div className="flex items-center gap-6 text-sm font-medium text-gray-400 uppercase tracking-widest">
                 {links.map(link => (
                   <a 
                     key={link.name} 
                     href={link.href}
                     className="hover:text-white transition-colors"
                   >
                     {link.name}
                   </a>
                 ))}
               </div>
               <a 
                 href="/#contact"
                 className="px-5 py-2 text-xs font-semibold uppercase tracking-widest bg-white text-black rounded-full hover:bg-gray-200 transition-all"
               >
                 Contact Me
               </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-dark-900/95 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <button 
              className="absolute top-8 right-8 p-2 text-gray-400 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-display font-medium text-gray-300 hover:text-white"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                  href="/#contact"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: links.length * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 px-8 py-4 bg-primary-500 text-white rounded-full text-xl font-medium"
                >
                  Let's Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
