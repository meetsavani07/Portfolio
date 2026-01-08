import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Info,
  Briefcase,
  Grid3x3,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: Info },
    { path: '/services', label: 'Services', icon: Briefcase },
    { path: '/portfolio', label: 'Portfolio', icon: Grid3x3 },
    { path: '/reviews', label: 'Reviews', icon: MessageSquare },
    { path: '/contact', label: 'Contact', icon: Phone },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:block fixed w-full z-50 top-0 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left - Menu Items */}
          <div className="flex items-center gap-8 flex-1">
            {links.slice(0, 3).map((link, i) => {
              const active = location.pathname === link.path;

              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative group"
                >
                  <Link
                    to={link.path}
                    className={`text-sm font-playfair transition-all duration-300 ${
                      active
                        ? 'text-white'
                        : 'text-gray-400 group-hover:text-gray-200'
                    }`}
                  >
                    {link.label}
                  </Link>

                  {active && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#d4d4d4] to-[#505050] rounded-full"
                      transition={{
                        type: 'spring',
                        duration: 0.5,
                        bounce: 0.2,
                      }}
                    />
                  )}

                  {!active && (
                    <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#545353] to-[#c2c0c0] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Center - Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-playfair select-none text-white px-8"
          >
            MEET SAVANI
          </motion.div>

          {/* Right - Menu Items + CTA */}
          <div className="flex items-center gap-8 flex-1 justify-end">
            {links.slice(3).map((link, i) => {
              const active = location.pathname === link.path;

              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i + 3) * 0.05 }}
                  className="relative group"
                >
                  <Link
                    to={link.path}
                    className={`text-sm font-playfair transition-all duration-300 ${
                      active
                        ? 'text-white'
                        : 'text-gray-400 group-hover:text-gray-200'
                    }`}
                  >
                    {link.label}
                  </Link>

                  {active && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#d4d4d4] to-[#505050] rounded-full"
                      transition={{
                        type: 'spring',
                        duration: 0.5,
                        bounce: 0.2,
                      }}
                    />
                  )}

                  {!active && (
                    <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#545353] to-[#c2c0c0] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                  )}
                </motion.div>
              );
            })}

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="h-10 px-6 rounded-full flex items-center gap-2 transition-all duration-500 font-semibold text-sm overflow-hidden border border-white/30 hover:border-white/80 bg-transparent hover:bg-white/5 text-white"
                style={{
                  boxShadow: '0 0 16px rgba(255, 250, 250, 0)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 32px rgba(255, 250, 250, 0.5), 0 0 64px rgba(255, 250, 250, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 16px rgba(255, 250, 250, 0)';
                }}
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-40 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="px-6 h-14 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-lg font-black font-transcity tracking-wider select-none"
          >
            MEET SAVANI
          </motion.div>
        </div>
      </div>

      {/* Mobile Floating Dock */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex gap-3 px-4 py-3 bg-black/60 backdrop-blur-xl rounded-full border border-white/20 shadow-lg"
        >
          {links.map((link) => {
            const active = location.pathname === link.path;
            const Icon = link.icon;

            return (
              <motion.div
                key={link.path}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={link.path}
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                  title={link.label}
                >
                  <Icon size={20} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

export default Navbar;
