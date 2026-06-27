import React from "react";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BG from "../assets/BackGround/Home.jpeg";
import { projects } from "../constants/portfolio";

const Home: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      id="home"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // 'fixed' breaks on iOS Safari — use 'scroll' universally,
        // it's imperceptible behind the blur overlay
        backgroundAttachment: "scroll",
      }}
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 backdrop-blur-md bg-black/30" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-20 sm:py-24 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center">
          {/* ── LEFT CONTENT ── */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1
                className="
                font-playfair leading-[1.1] mb-4 sm:mb-6
                text-[clamp(2rem,6vw,4.5rem)]
              "
              >
                <span className="text-[#E1E1E1] block">Building brands</span>
                <span className="text-[#E1E1E1]">to drive </span>
                <span className="text-gray-400 italic font-normal">
                  Results
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-gray-500 uppercase mt-2">
                Portfolio Showcase · Graphic & UI/UX Designer  
              </p>
            </motion.div>
            
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="
                text-gray-400 font-merriweather leading-relaxed max-w-xl
                text-[clamp(0.9rem,2vw,1.15rem)]
              "
            >
              I merge bold strategy, compelling storytelling, and timeless
              design to craft unforgettable brand experiences that truly
              resonate.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 sm:gap-4 pt-2"
            >
              {/* Let's Talk */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group inline-block"
              >
                <Link
                  to="/contact"
                  className="
                    relative group
                    h-11 sm:h-12
                    px-5 sm:px-7
                    shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full
                    flex items-center gap-2 sm:gap-3
                    transition-all duration-300 font-semibold overflow-hidden
                  "
                >
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                    Let's Talk
                  </span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight size={15} className="text-[#E1E1E1]" />
                  </motion.div>
                </Link>
              </motion.div>

              {/* My Work */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group inline-block"
              >
                <Link
                  to="/portfolio"
                  className="
                    relative group
                    h-11 sm:h-12
                    px-5 sm:px-7
                    shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full
                    flex items-center gap-2 sm:gap-3
                    transition-all duration-300 font-semibold overflow-hidden
                  "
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
                  <span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                    My Work
                  </span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Monitor size={15} className="text-[#E1E1E1]" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT CONTENT ── */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col gap-4 sm:gap-5"
          >
            {/* Main Signature Card */}
            <motion.div
              initial={{ rotate: -2, scale: 0.95 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="
                relative bg-[#0f0f0f] rounded-2xl sm:rounded-3xl
                p-5 sm:p-6 md:p-8
                border border-white/10 shadow-2xl overflow-hidden group
              "
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-16 sm:w-20 h-16 sm:h-20 border-t-2 border-l-2 border-white/20 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-16 sm:w-20 h-16 sm:h-20 border-b-2 border-r-2 border-white/20 rounded-br-3xl" />

              {/* Name heading */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 mb-4 sm:mb-6"
              >
                <h3 className="text-[10px] sm:text-xs font-inter tracking-[0.2em] text-gray-400 mb-1 sm:mb-2">
                  GRAPHIC DESIGNER
                </h3>
                <div className="relative">
                  <h2 className="text-[clamp(1.6rem,5vw,3rem)] font-irish text-[#E1E1E1] leading-tight">
                    Meet Savani
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="h-px bg-linear-to-r from-white/60 via-white/20 to-transparent mt-2"
                  />
                </div>
              </motion.div>

              {/* Role badges */}
              <div className="relative z-10 flex flex-wrap gap-2 mb-4 sm:mb-6">
                {["Designer", "Developer", "Creator"].map((role, i) => (
                  <motion.span
                    key={role}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 + i * 0.1, type: "spring" }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-gray-300 backdrop-blur-sm"
                  >
                    {role}
                  </motion.span>
                ))}
              </div>

              {/* Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  {
                    value: `${projects.filter((p) => p.category !== "Concept Work").length}+`,
                    label: "Projects",
                    border: false,
                  },
                  { value: "1+", label: "Years", border: true },
                  { value: "100%", label: "Passion", border: false },
                ].map(({ value, label, border }) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                    className={`text-center ${border ? "border-x border-white/10 px-1" : ""}`}
                  >
                    <div className="text-xl sm:text-2xl font-black text-white mb-0.5 sm:mb-1">
                      {value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-400">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Secondary Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Location */}
              <motion.div
                initial={{ rotate: -3, opacity: 0 }}
                animate={{ rotate: -2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.7 }}
                className="
                  bg-[#0f0f0f] rounded-2xl
                  p-4 sm:p-5
                  shadow-inner shadow-white/20
                  flex flex-col items-center justify-center
                  min-h-22.5 sm:min-h-25
                "
              >
                <div className="text-xl sm:text-2xl mb-1.5">📍</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mb-0.5">
                  Based in
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white">
                  Surat, IN
                </div>
              </motion.div>

              {/* Status */}
              <motion.div
                initial={{ rotate: 3, opacity: 0 }}
                animate={{ rotate: 2, opacity: 1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ delay: 0.8 }}
                className="
                  bg-[#0f0f0f] rounded-2xl
                  p-4 sm:p-5
                  shadow-inner shadow-white/20
                  flex flex-col items-center justify-center
                  min-h-22.5 sm:min-h-25
                "
              >
                <div className="flex items-center gap-1.5 mb-1.5">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-green-500 rounded-full"
                  />
                  <span className="text-xl sm:text-2xl">💼</span>
                </div>
                <div className="text-[10px] sm:text-xs text-gray-400 mb-0.5">
                  Status
                </div>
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
