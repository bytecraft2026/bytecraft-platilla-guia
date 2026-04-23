import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Container } from './ui/Container';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'MANIFESTO', href: '#manifesto' },
    { name: 'SERVICES', href: '#services' },
    { name: 'THE_WORKSHOP', href: '#workshop' },
    { name: 'DIAGNOSTIC', href: '#diagnostic' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-carbon/90 backdrop-blur-xl py-4 border-b border-brand/10' : 'bg-transparent py-8'}`}>
      <Container className="flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-brand/10 border border-brand/20 flex items-center justify-center group-hover:bg-brand/20 transition-colors duration-300">
            <span className="text-brand font-bold text-lg select-none">B</span>
          </div>
          <span className="text-white font-display font-bold text-xl tracking-tighter uppercase group-hover:text-brand transition-colors duration-300">BYTECRAFT</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-bold tracking-[0.25em] text-gray-500 hover:text-brand transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </a>
            ))}
          </div>
          <a
            href="#diagnostic"
            className="px-6 py-2 border border-brand/30 text-brand hover:bg-brand hover:text-white transition-all text-[10px] font-bold tracking-[0.2em] relative group"
          >
            <span className="relative z-10">INITIATE_PROJ</span>
            <div className="absolute inset-0 bg-brand scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-400 hover:text-brand transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-carbon/95 backdrop-blur-2xl z-40 md:hidden p-12 flex flex-col justify-center gap-12"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-display font-bold tracking-widest text-white hover:text-brand transition-colors text-right border-b border-brand/10 pb-4"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#diagnostic"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-5 border border-brand text-brand font-bold tracking-[0.3em] text-xs hover:bg-brand hover:text-white transition-all"
            >
              INITIATE_PROJ
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
