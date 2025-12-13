import React from "react";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BG from "../assets/Background/Home.jpeg";
import avatar from "../assets/avatar/home-main.svg";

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
            {/* Available for work badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2.5"
            >
              <div className="w-2.5 h-2.5 bg-[#00ff00] rounded-full animate-pulse shadow-[0_0_10px_rgba(0,255,0,0.8)]"></div>
              <span className="text-[#E1E1E1] text-sm tracking-wide">
                available for work
              </span>
            </motion.div>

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
                className="relative group inline-block"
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
                className="relative group inline-block"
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

          {/* RIGHT CONTENT - Profile Card */}
          <motion.div
            initial={{ x: 50, opacity: 0, rotate: 0 }}
            animate={{ x: 0, opacity: 1, rotate: -5 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="relative w-80 sm:w-96 lg:w-[350px] aspect-[3/3] rounded-3xl p-1 overflow-hidden">
                <div className="w-full h-full rounded-[25px] flex items-center justify-center shadow-inner shadow-white/30 bg-[#0f0f0f]">
                  <img src={avatar} alt="avatar" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
