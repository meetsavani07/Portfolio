import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CONFIG, OG_IMAGE } from "../constants/seo";
import HeroCarousel from "../components/HeroCarousel";

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Meet Savani — Brand & UI/UX Designer + React / Next.js Developer</title>
        <meta name="description" content={SITE_CONFIG.description} />
        <link rel="canonical" href={`${SITE_CONFIG.url}/`} />
        <meta
          property="og:title"
          content={`${SITE_CONFIG.name} — Brand & UI/UX Designer + React / Next.js Developer for Startups Worldwide`}
        />
        <meta property="og:description" content={SITE_CONFIG.description} />
        <meta property="og:url" content={`${SITE_CONFIG.url}/`} />
        <meta property="og:image" content={OG_IMAGE} />
      </Helmet>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        id="home"
        className="min-h-screen flex items-center relative overflow-hidden bg-[#090A09]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-28 sm:pt-24 lg:pt-24 pb-28 sm:pb-16 lg:pb-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* ── LEFT CONTENT ── */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-4 sm:space-y-5"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {/* Fixed "Impect" → "impact" — this typo had crept back into
                    the live H1 */}
                <h1
                  className="font-playfair leading-[1.1] mb-4 sm:mb-6 text-[clamp(2rem,6vw,4.5rem)]"
                  style={{ textWrap: "balance" } as React.CSSProperties}
                >
                  <span className="text-[#E1E1E1] block">Building brands</span>
                  <span className="text-[#E1E1E1]">to drive </span>
                  <span className="text-gray-400 font-transcity ">
                    Impact
                  </span>
                </h1>
                <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-gray-500 uppercase mt-2">
                  Brand Identity · UI/UX Design · Pitch Decks 
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-gray-400 font-merriweather leading-relaxed max-w-xl text-[clamp(0.9rem,2vw,1.15rem)]"
              >
                I partner with founders and growing companies worldwide on brand
                identity, UI/UX design, and pitch decks — helping ambitious
                teams look and feel like the market leader they're becoming.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-3 sm:gap-4 pt-2"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  <Link
                    to="/contact"
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  <Link
                    to="/portfolio"
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                      View Case Studies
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

            {/* ── RIGHT CONTENT — 3D coverflow project carousel ── */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <HeroCarousel />
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );  
};

export default Home;
