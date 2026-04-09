import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BG from '../assets/BackGround/Home1.jpeg';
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

      <div className="w-full max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-5 sm:space-y-6 lg:space-y-8"
          >
            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-playfair leading-[1.1] mb-3 sm:mb-4 lg:mb-6">
                <span className="text-[#F8F8F8] block">Building brands</span>
                <span className="text-[#F8F8F8]">to drive </span>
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
              className="text-gray-400 text-xs xs:text-sm sm:text-base lg:text-lg font-merriweather leading-relaxed max-w-2xl"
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
              className="flex flex-wrap gap-2 xs:gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              {/* Hire Me Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group inline-block"
              >
                <Link
                  to="/contact"
                  className="relative group h-10 xs:h-11 sm:h-12 px-4 xs:px-5 sm:px-6 lg:px-7 py-2 sm:py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full flex items-center gap-2 xs:gap-2.5 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden text-xs xs:text-sm sm:text-base"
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

                  <motion.span className="relative z-10 font-['Playfair_Display'] text-[#F8F8F8]">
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
                    <ArrowRight size={14} className="text-[#F8F8F8] xs:hidden sm:inline" />
                    <ArrowRight size={12} className="text-[#F8F8F8] hidden xs:inline sm:hidden" />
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
                  className="relative group h-10 xs:h-11 sm:h-12 px-4 xs:px-5 sm:px-6 lg:px-7 py-2 sm:py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full flex items-center gap-2 xs:gap-2.5 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden text-xs xs:text-sm sm:text-base"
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

                  <motion.span className="relative z-10 font-['Playfair_Display'] text-[#F8F8F8]">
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
                    <Monitor size={14} className="text-[#F8F8F8] xs:hidden sm:inline" />
                    <Monitor size={12} className="text-[#F8F8F8] hidden xs:inline sm:hidden" />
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
            className="relative flex flex-col gap-4 sm:gap-5 lg:gap-6 mt-8 sm:mt-10 lg:mt-0"
          >
            {/* Main Signature Card */}
            <motion.div
              initial={{ rotate: -2, scale: 0.95 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="relative bg-linear-to-br from-[#0f0f0f] to-[#0f0f0f] rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-6 lg:p-8 border border-white/10 shadow-2xl overflow-hidden group"
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-12 xs:w-16 sm:w-20 h-12 xs:h-16 sm:h-20 border-t-2 border-l-2 border-white/20 rounded-tl-2xl sm:rounded-tl-3xl"></div>
              <div className="absolute bottom-0 right-0 w-12 xs:w-16 sm:w-20 h-12 xs:h-16 sm:h-20 border-b-2 border-r-2 border-white/20 rounded-br-2xl sm:rounded-br-3xl"></div>

              {/* Signature heading */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 mb-4 xs:mb-5 sm:mb-6"
              >
                <h3 className="text-xs xs:text-sm font-inter tracking-[0.15em] xs:tracking-[0.2em] text-gray-400 mb-1 xs:mb-2">
                  GRAPHIC DESIGNER
                </h3>
                <div className="relative">
                  <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-irish text-[#F8F8F8] leading-tight">
                    Meet Savani
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="h-0.5 bg-linear-to-r from-white/60 via-white/20 to-transparent mt-1.5 xs:mt-2"
                  />
                </div>
              </motion.div>

              {/* Role badges */}
              <div className="relative z-10 flex flex-wrap gap-1.5 xs:gap-2 mb-4 xs:mb-5 sm:mb-6">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                  className="px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Designer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.1, type: 'spring' }}
                  className="px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Developer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: 'spring' }}
                  className="px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Creator
                </motion.span>
              </div>

              {/* Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="text-center"
                >
                  <div className="text-lg xs:text-xl sm:text-2xl font-black text-white mb-0.5 xs:mb-1">
                    {projects.length}+
                  </div>
                  <div className="text-xs text-gray-400">Projects</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="text-center border-x border-white/10"
                >
                  <div className="text-lg xs:text-xl sm:text-2xl font-black text-white mb-0.5 xs:mb-1">
                    1.5+
                  </div>
                  <div className="text-xs text-gray-400">Years</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="text-center"
                >
                  <div className="text-lg xs:text-xl sm:text-2xl font-black text-white mb-0.5 xs:mb-1">
                    100%
                  </div>
                  <div className="text-xs text-gray-400">Passion</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Secondary Info Cards */}
            <div className="grid grid-cols-2 gap-2 xs:gap-3 sm:gap-4">
              {/* Location card */}
              <motion.div
                initial={{ rotate: -3, opacity: 0 }}
                animate={{ rotate: -2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.7 }}
                className="bg-[#0f0f0f] rounded-xl xs:rounded-2xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 shadow-inner shadow-white/20 flex flex-col items-center justify-center"
              >
                <div className="text-lg xs:text-xl mb-1">📍</div>
                <div className="text-xs text-gray-400 mb-0.5">Based in</div>
                <div className="text-xs xs:text-sm font-semibold text-white">
                  Surat, IN
                </div>
              </motion.div>

              {/* Status card */}
              <motion.div
                initial={{ rotate: 3, opacity: 0 }}
                animate={{ rotate: 2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.8 }}
                className="bg-[#0f0f0f] rounded-xl xs:rounded-2xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 shadow-inner shadow-white/20 flex flex-col items-center justify-center"
              >
                <div className="flex items-center gap-2 mb-1">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1.5 h-1.5 xs:w-2 xs:h-2 bg-green-500 rounded-full"
                  />
                  <span className="text-lg xs:text-xl">💼</span>
                </div>
                <div className="text-xs text-gray-400 mb-0.5">Status</div>
                <div className="text-xs xs:text-sm font-semibold text-white">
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