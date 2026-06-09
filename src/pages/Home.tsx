import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BG from '../assets/BackGround/Home.jpeg';
import { projects } from '../constants/portfolio';

const Home: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, backgroundPositionY: '0px' }}
      animate={{ opacity: 1, backgroundPositionY: '30px' }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 1.2,
        ease: 'easeInOut',
      }}
      id="home"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
      className="min-h-screen flex items-center  relative overflow-hidden"
    >
      <div className="absolute inset-0 backdrop-blur-md bg-black/30"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-5 sm:space-y-6 md:space-y-8"
          >
            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-playfair leading-[1.1] mb-4 sm:mb-6">
                <span className="text-[#E1E1E1] block">Building brands</span>
                <span className="text-[#E1E1E1]">to drive </span>
                <span className="text-gray-400 italic font-normal">
                  Results
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-base sm:text-lg md:text-xl font-merriweather leading-relaxed max-w-2xl"
            >
              We merge bold strategy, compelling storytelling, and timeless
              design to craft unforgettable brand experiences that truly
              resonate.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              {/* Hire Me Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group inline-block"
              >
                <Link
                  to="/contact"
                  className="relative group h-10 sm:h-12 px-5 sm:px-7 py-2 sm:py-3 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: 'easeInOut',
                    }}
                  />

                  <motion.span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                    Let's Talk
                  </motion.span>

                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <ArrowRight size={14} className="text-[#E1E1E1] sm:w-4 sm:h-4" />
                  </motion.div>
                </Link>
              </motion.div>

              {/* Gallery Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group inline-block"
              >
                <Link
                  to="/portfolio"
                  className="relative group h-10 sm:h-12 px-5 sm:px-7 py-2 sm:py-3 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: 'easeInOut',
                    }}
                  />

                  <motion.span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                    My Work
                  </motion.span>

                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Monitor size={14} className="text-[#E1E1E1] sm:w-4 sm:h-4" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT - Signature Style Cards */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex flex-col gap-6 sm:mt-10"
          >
            {/* Main Signature Card */}
            <motion.div
              initial={{ rotate: -2, scale: 0.95 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="relative bg-linear-to-br from-[#0f0f0f] to-[#0f0f0f] rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-white/10 shadow-2xl overflow-hidden group"
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-white/20 rounded-tl-3xl"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-white/20 rounded-br-3xl"></div>

              {/* Signature heading */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 mb-4 sm:mb-6"
              >
                <h3 className="text-[10px] sm:text-xs md:text-sm font-inter tracking-[0.2em] text-gray-400 mb-1 sm:mb-2">
                  GRAPHIC DESIGNER
                </h3>
                <div className="relative">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-irish text-[#E1E1E1] leading-tight">
                    Meet Savani
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="h-0.5 bg-linear-to-r from-white/60 via-white/20 to-transparent mt-2"
                  />
                </div>
              </motion.div>

              {/* Role badges */}
              <div className="relative z-10 flex flex-wrap gap-2 mb-4 sm:mb-6">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-gray-300 backdrop-blur-sm"
                >
                  Designer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.1, type: 'spring' }}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-gray-300 backdrop-blur-sm"
                >
                  Developer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: 'spring' }}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-gray-300 backdrop-blur-sm"
                >
                  Creator
                </motion.span>
              </div>

              {/* Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="text-center"
                >
                  <div className="text-lg sm:text-xl md:text-2xl font-black text-white mb-0.5 sm:mb-1">
                    {
                      projects.filter((p) => p.category !== 'Concept Work')
                        .length
                    }
                    +
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-400">Projects</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="text-center border-x border-white/10"
                >
                  <div className="text-lg sm:text-xl md:text-2xl font-black text-white mb-0.5 sm:mb-1">1+</div>
                  <div className="text-[10px] sm:text-xs text-gray-400">Years</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="text-center"
                >
                  <div className="text-lg sm:text-xl md:text-2xl font-black text-white mb-0.5 sm:mb-1">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-400">Passion</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Secondary Info Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Location card */}
              <motion.div
                initial={{ rotate: -3, opacity: 0 }}
                animate={{ rotate: -2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.7 }}
                className="bg-[#0f0f0f] rounded-2xl p-3 sm:p-4 shadow-inner shadow-white/20 flex flex-col items-center justify-center"
              >
                <div className="text-lg sm:text-xl mb-1 sm:mb-2">📍</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mb-0.5 sm:mb-1">Based in</div>
                <div className="text-xs sm:text-sm font-semibold text-white">
                  Surat, IN
                </div>
              </motion.div>

              {/* Status card */}
              <motion.div
                initial={{ rotate: 3, opacity: 0 }}
                animate={{ rotate: 2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.8 }}
                className="bg-[#0f0f0f] rounded-2xl p-3 sm:p-4 shadow-inner shadow-white/20 flex flex-col items-center justify-center"
              >
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"
                  />
                  <span className="text-lg sm:text-xl">💼</span>
                </div>
                <div className="text-[10px] sm:text-xs text-gray-400 mb-0.5 sm:mb-1">Status</div>
                <div className="text-xs sm:text-sm font-semibold text-white">
                  Available
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
