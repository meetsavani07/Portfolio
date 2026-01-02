import React from "react";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
// import BG from "../assets/BackGround/Home.jpeg";

const Home: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, backgroundPositionY: "0px" }}
      animate={{ opacity: 1, backgroundPositionY: "30px" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      id="home"
      // style={{
      //   backgroundImage: `url(${BG})`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      //   backgroundAttachment: "fixed",
      // }}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 backdrop-blur-md bg-black/30" />

      {/* CENTERED CONTENT */}
      <div className="relative z-10 px-6 sm:px-10 text-center flex flex-col items-center max-w-4xl">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-6"
        >
          <span className="text-[#E1E1E1] font-black font-playfair block">
            Building brands
          </span>
          <span className="text-[#E1E1E1] font-black font-playfair">
            to drive{" "}
          </span>
          <span className="text-[#E1E1E1] italic font-normal font-['Playfair_Display']">
            Results
          </span>
        </motion.h1>
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 font-satoshi text-base sm:text-lg leading-relaxed max-w-2xl"
        >
          We merge bold strategy, compelling storytelling, and timeless design
          to craft unforgettable brand experiences that truly resonate.
        </motion.p>
        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mt-8 justify-center">
          {/* Let's Talk */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/contact"
              className="relative h-12 px-8 py-3 shadow-inner shadow-white/40 bg-[#0f0f0f] rounded-full flex items-center gap-3 font-semibold overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12"
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10 font-['Playfair_Display'] text-[#E1E1E1]">
                Let's Talk
              </span>
              <ArrowRight size={16} className="relative z-10 text-[#E1E1E1]" />
            </Link>
          </motion.div>

          {/* My Work */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/portfolio"
              className="relative h-12 px-8 py-3 shadow-inner shadow-white/40 bg-[#0f0f0f] rounded-full flex items-center gap-3 font-semibold overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12"
                animate={{ x: ["100%", "-100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10 font-['Playfair_Display'] text-[#E1E1E1]">
                My Work
              </span>
              <Monitor size={16} className="relative z-10 text-[#E1E1E1]" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
