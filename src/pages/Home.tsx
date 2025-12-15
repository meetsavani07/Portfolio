import React from "react";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BG from "../assets/BackGround/Home.jpeg";

const Home: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, backgroundPositionY: "0px" }}
      animate={{ opacity: 1, backgroundPositionY: "30px" }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 1.2,
        ease: "easeInOut",
      }}
      id="home"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
      className="min-h-screen flex items-center bg-[#0a0a0a] relative overflow-hidden"
    >
      <div className="absolute inset-0 backdrop-blur-md bg-black/30"></div>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-6">
                <span className="text-[#E1E1E1] font-black font-playfair block">
                  Building brands
                </span>
                <span className="text-[#E1E1E1] font-black font-playfair">
                  to drive{" "}
                </span>
                <span className="text-[#E1E1E1] font-['Playfair_Display'] italic font-normal">
                  Results
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 font-satoshi text-base sm:text-lg leading-relaxed max-w-2xl"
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
              className="flex flex-wrap gap-4 pt-4"
            >
              {/* Gallery Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-target relative group inline-block"
              >
                <Link
                  to="/portfolio"
                  className="relative group h-12 bg-black px-8 py-3 shadow-[#FFFAFA] shadow-sm rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                  />

                  <motion.span className="relative z-10 font-['Playfair_Display'] text-[#E1E1E1]">
                    My Work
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
                    <Monitor size={16} className="text-[#E1E1E1]" />
                  </motion.div>
                </Link>
              </motion.div>

              {/* Hire Me Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-target relative group inline-block"
              >
                <Link
                  to="/portfolio"
                  className="relative group h-12 bg-black px-8 py-3 shadow-[#FFFAFA] shadow-sm rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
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
              className="relative bg-gradient-to-br from-[#0f0f0f] to-[#0f0f0f] rounded-3xl p-8 border border-white/10 shadow-2xl overflow-hidden group"
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-white/20 rounded-tl-3xl"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-white/20 rounded-br-3xl"></div>

              {/* Signature heading */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 mb-6"
              >
                <h3 className="text-sm font-inter tracking-[0.3em] text-gray-400 mb-2">
                  CREATIVE MIND
                </h3>
                <div className="relative">
                  <h2 className="text-4xl sm:text-5xl font-['Great_Vibes'] text-[#E1E1E1] leading-tight">
                    Meet Savani
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="h-[2px] bg-gradient-to-r from-white/60 via-white/20 to-transparent mt-2"
                  />
                </div>
              </motion.div>

              {/* Role badges */}
              <div className="relative z-10 flex flex-wrap gap-2 mb-6">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Designer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.1, type: "spring" }}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Developer
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: "spring" }}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 backdrop-blur-sm"
                >
                  Creator
                </motion.span>
              </div>

              {/* Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-4 ">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="text-center"
                >
                  <div className="text-2xl font-black text-white mb-1">8+</div>
                  <div className="text-xs text-gray-400">Projects</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="text-center border-x border-white/10"
                >
                  <div className="text-2xl font-black text-white mb-1">2+</div>
                  <div className="text-xs text-gray-400">Years</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="text-center"
                >
                  <div className="text-2xl font-black text-white mb-1">
                    100%
                  </div>
                  <div className="text-xs text-gray-400">Passion</div>
                </motion.div>
              </div>

              {/* Animated gradient overlay */}
              <motion.div
                animate={{
                  background: [
                    "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 35%, transparent 70%)",
                    "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 35%, transparent 70%)",
                    "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 35%, transparent 70%)",
                  ],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
              />
            </motion.div>

            {/* Secondary Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Location card */}
              <motion.div
                initial={{ rotate: -3, opacity: 0 }}
                animate={{ rotate: -2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.7 }}
                className="bg-[#0f0f0f] rounded-2xl p-4 shadow-lg"
              >
                <div className="text-xl mb-2">📍</div>
                <div className="text-xs text-gray-400 mb-1">Based in</div>
                <div className="text-sm font-semibold text-white">
                  Surat, IN
                </div>
              </motion.div>

              {/* Status card */}
              <motion.div
                initial={{ rotate: 3, opacity: 0 }}
                animate={{ rotate: 2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.8 }}
                className="bg-[#0f0f0f] rounded-2xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-2 mb-2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-green-500 rounded-full"
                  />
                  <span className="text-xl">💼</span>
                </div>
                <div className="text-xs text-gray-400 mb-1">Status</div>
                <div className="text-sm font-semibold text-white">
                  Available
                </div>
              </motion.div>
            </div>

            {/* Handwritten signature */}
            {/* <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6, duration: 1 }}
              className="relative flex justify-end pr-4"
            >
              <div className="text-right">
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.8, duration: 2, ease: "easeInOut" }}
                  className="text-3xl font-['Pacifico'] text-white/60 italic"
                >
                  - Meet Savani
                </motion.div>
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
