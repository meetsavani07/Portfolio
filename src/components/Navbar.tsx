import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  Briefcase,
  Grid3x3,
  MessageSquare,
  Phone,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home", icon: Home },
    { path: "/about", label: "About", icon: Info },
    { path: "/services", label: "Services", icon: Briefcase },
    { path: "/portfolio", label: "Portfolio", icon: Grid3x3 },
    { path: "/reviews", label: "Reviews", icon: MessageSquare },
    { path: "/contact", label: "Contact", icon: Phone },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:block fixed w-full z-50 top-0 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xl sm:text-2xl font-black font-irish bg-linear-to-b from-[#FFFAFA] to-[#505050] bg-clip-text text-transparent sm:tracking-wider select-none"
          >
            MEET SAVANI
          </motion.div>

          <div className="flex items-center gap-8">
            {links.map((link, i) => {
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
                    className={`text-sm font-merriweather transition-all duration-300 ${
                      active
                        ? "text-white"
                        : "text-gray-400 group-hover:text-gray-200"
                    }`}
                  >
                    {link.label}
                  </Link>

                  {active && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 bg-linear-to-r from-[#d4d4d4] to-[#505050] rounded-full"
                      transition={{
                        type: "spring",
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
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-40 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="px-6 h-14 flex items-center justify-start">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xl sm:text-2xl font-black font-irish uppercase bg-linear-to-b from-[#FFFAFA] to-[#505050] bg-clip-text text-transparent tracking-wider select-none"
          >
            Meet Savani
          </motion.div>

          {/* Hire Me Button */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }} 
            className="relative group inline-block ml-auto"
          >
            <Link
              to="/contact"
              className="relative group h-10 px-4 py-2 shadow-inner shadow-white/40 bg-[#0f0f0f] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />

              <motion.span className="relative z-10 font-['Playfair_Display'] text-[#E1E1E1]">
                Let's Talk
              </motion.span>

              <motion.div
                className="relative z-10"
                animate={{ x: [0, 3, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight size={16} className="text-[#E1E1E1]" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile Floating Dock */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex gap-3 px-4 py-3 rounded-full shadow-inner shadow-white/20 bg-[#0A0A0A]"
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
                      ? "text-[#ffffff] bg-white/10 shadow-inner shadow-white/30 opacity-80"
                      : "text-gray-400 hover:text-white hover:bg-white/10 opacity-60"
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
