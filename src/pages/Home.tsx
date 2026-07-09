import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  ArrowRight,
  Star,
  TrendingUp,
  Palette,
  CircleCheck as CheckCircle2,
  Circle,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import BG from "../assets/BackGround/Home.jpeg";
import { projects } from "../constants/portfolio";
import { clients } from "../constants/clientsreviews";

const Home: React.FC = () => {
  const completedProjects = projects.filter(
    (p) => p.category !== "Concept Work" && p.category !== "Update Soon",
  ).length;

  const services = [
    { label: "Brand Identity Design", done: true },
    { label: "UI/UX Design", done: true },
    { label: "Promotional Design", active: true },
    { label: "Pitch Deck Design", done: false },
  ];

  const stats = [
    {
      icon: TrendingUp,
      value: `${completedProjects}+`,
      label: "Projects Done",
      sub: "+3 this quarter",
    },
    { icon: Palette, value: "8+", label: "Industries", sub: "Ops efficiency" },
    { icon: Star, value: "5.0", label: "Avg. Rating", sub: "Client score" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, backgroundPositionY: "0px" }}
      animate={{ opacity: 1, backgroundPositionY: "30px" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      id="home"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // FIX: backgroundAttachment removed from here — it caused a visible
        // rendering-corruption glitch (torn/static band) on mobile Chrome/Android
        // when combined with backdrop-blur-md below. Controlled via className instead.
      }}
      className="min-h-screen flex items-center relative overflow-hidden bg-scroll lg:bg-fixed"
    >
      <div className="absolute inset-0 backdrop-blur-md bg-black/30" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 items-center">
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
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1] whitespace-nowrap">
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
                    <ArrowRight
                      size={14}
                      className="text-[#E1E1E1] sm:w-4 sm:h-4"
                    />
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
                  className="relative group h-10 sm:h-12 px-5 sm:px-7 py-2 sm:py-3 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                  <motion.span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1] whitespace-nowrap">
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
                    <Monitor
                      size={14}
                      className="text-[#E1E1E1] sm:w-4 sm:h-4"
                    />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT — Dashboard-style cards */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex flex-col gap-3 sm:gap-4 sm:mt-10"
          >
            {/* Top bar — Active status */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-between flex-wrap gap-2 bg-[#0f0f0f] shadow-inner shadow-white/10 border border-white/8 rounded-2xl px-4 py-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-gray-400 rounded-full shrink-0"
                />
                <span className="text-xs sm:text-sm font-semibold text-gray-400 font-inter whitespace-nowrap">
                  Active Engagement
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                  Meet Savani
                </span>
              </div>
              <span className="text-[10px] sm:text-xs text-gray-400 border border-gray-400/30 bg-gray-400/10 px-2.5 py-1 rounded-full font-medium shrink-0">
                Available
              </span>
            </motion.div>

            {/* Stats row */}
            <div className="grid grid-cols-2 xs:grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="bg-[#0f0f0f] shadow-inner shadow-white/10 border border-white/8 rounded-2xl p-3 sm:p-4 flex flex-col gap-1.5 min-w-0"
                >
                  <div className="flex items-center justify-between">
                    <stat.icon size={14} className="text-gray-600 shrink-0" />
                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    >
                      <TrendingUp size={12} className="text-gray-400" />
                    </motion.div>
                  </div>
                  <p className="text-xl sm:text-2xl font-black text-gray-400 truncate">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-500 leading-tight">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium">
                    {stat.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Project progress card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-[#0f0f0f] shadow-inner shadow-white/10 border border-white/8 rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold text-gray-400">Service Focus</p>
                <span className="text-[10px] text-gray-500 font-mono">
                  Phase 3 of 4
                </span>
              </div>

              <div className="space-y-2.5 mb-4">
                {services.map((svc, i) => (
                  <motion.div
                    key={svc.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.08 }}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {svc.done ? (
                        <CheckCircle2
                          size={15}
                          className="text-white/40 shrink-0"
                        />
                      ) : svc.active ? (
                        <motion.div
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-3.5 h-3.5 rounded-full border-2 border-white/70 flex items-center justify-center shrink-0"
                        >
                          <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        </motion.div>
                      ) : (
                        <Circle size={15} className="text-white/20 shrink-0" />
                      )}
                      <span
                        className={`text-xs font-inter truncate ${svc.done ? "line-through text-gray-700" : svc.active ? "text-gray-400 font-semibold" : "text-gray-500"}`}
                      >
                        {svc.label}
                      </span>
                    </div>
                    {svc.active && (
                      <span className="text-[10px] text-gray-400 border border-gray-400/20 bg-white/5 px-2 py-0.5 rounded-full shrink-0">
                        Active
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "62%" }}
                    transition={{ delay: 1.5, duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-white/60 rounded-full"
                  />
                </div>
                <div className="flex flex-wrap justify-between gap-x-2">
                  <span className="text-[10px] text-gray-500">
                    62% complete
                  </span>
                  <span className="text-[10px] text-gray-500">
                    Est. 3 weeks remaining
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Bottom — clients + industries */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="bg-[#0f0f0f] shadow-inner shadow-white/10 border border-white/8 rounded-2xl px-4 py-3 flex items-center justify-between flex-wrap gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Avatar stack */}
                <div className="flex -space-x-2 shrink-0">
                  {clients.slice(0, 4).map((c, i) => (
                    <div
                      key={c.id}
                      className="w-7 h-7 rounded-full border-2 border-[#0f0f0f] bg-white/10 flex items-center justify-center overflow-hidden shrink-0"
                      style={{ zIndex: 4 - i }}
                    >
                      {c.image ? (
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-[9px] font-bold text-gray-300">
                          {c.name.charAt(0)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                {/* Client rating stars */}
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <motion.div
                        key={s}
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 1.5 + s * 0.06,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <Star
                          size={11}
                          className="fill-gray-400 text-gray-400"
                        />
                      </motion.div>
                    ))}
                    <span className="ml-1 text-[11px] font-semibold text-gray-400">
                      5.0
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-600 font-inter">
                    Client rating
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-inter shrink-0">
                <Users size={13} className="text-gray-600" />
                <span className="font-bold text-gray-400">9+</span> clients
                served
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
