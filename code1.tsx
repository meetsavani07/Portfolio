import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home', id: 'home' },
    { path: '/', label: 'About', id: 'about' },
    { path: '/', label: 'Service', id: 'services' },
    { path: '/', label: 'Portfolio', id: 'portfolio' },
    { path: '/', label: 'Testimonials', id: 'reviews' },
    { path: '/', label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Only track sections on the home page
      if (location.pathname !== '/') {
        setActiveSection('');
        return;
      }

      const sections = ['home', 'about', 'services', 'portfolio', 'reviews', 'contact', 'terms'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <nav className="fixed w-full z-50 bg-black/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xl sm:text-2xl font-black font-transcity sm:tracking-wider bg-linear-to-b from-[#FFFAFA] to-[#505050] bg-clip-text text-transparent  select-none"
        >
          MEET SAVANI
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => {
            const isActive = location.pathname !== '/' ? false : activeSection === link.id;

            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative group"
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById(link.id);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`text-sm font-playfair transition-all duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-400 group-hover:text-gray-200'
                  }`}
                >
                  {link.label}
                </a>

                {/* Active underline */}
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#d4d4d4] to-[#505050] rounded-full"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                  />
                )}

                {/* Hover underline */}
                {!isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#545353] to-[#c2c0c0] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-white/10 border border-white/10 text-gray-200 hover:bg-white/20 transition-all"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-black/40 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-4 space-y-3">
              {links.map((link, i) => {
                const isActive = location.pathname !== '/' ? false : activeSection === link.id;

                return (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        const element = document.getElementById(link.id);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`block px-3 py-3 rounded-lg text-base font-playfair transition-all ${
                        isActive
                          ? 'text-white bg-white/10 border border-white/10'
                          : 'text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;