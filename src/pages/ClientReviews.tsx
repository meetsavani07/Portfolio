import React from "react";
import { motion } from "framer-motion";
import { clients, getClientStats } from "../constants/clientsreviews";
import { Star, Quote, Users, Calendar, ArrowRight } from "lucide-react";
import { projects } from "../constants/portfolio";
import defaultAvatar from "../assets/Gallery/none.png";
import { Link } from "react-router-dom";

const ClientReviews: React.FC = () => {
  const clientStats = getClientStats();

  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-8 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-20">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-center mb-16 "
        >
          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-black mb-4 leading-tight">
            <span className="text-[#E1E1E1]">Excellence</span>
            <span className="text-gray-400 font-tinos italic"> Speaks</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg text-center font-merriweather max-w-2xl mx-auto leading-relaxed">
            Building lasting partnerships through exceptional design and
            unwavering commitment to quality.
          </p>
        </motion.div>

        {/* Premium Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-3 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-16 sm:mb-20 md:mb-24 "
        >
          {[
            {
              label: "Happy Clients",
              value: projects.filter((p) => p.category !== "Concept Work")
                .length,
              suffix: "+",
              icon: Users,
              color: "from-emerald-500/50 to-transparent ",
            },
            {
              label: "Satisfaction",
              value: clientStats.averageRating,
              suffix: "",
              icon: Star,
              color: "from-yellow-500/50 to-transparent",
            },
            {
              label: "Experience",
              value: "1+",
              suffix: "",
              icon: Calendar,
              color: "from-blue-500/50 to-transparent",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500  rounded-2xl sm:rounded-3xl"></div>
              <div className="relative p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-inner shadow-white/20 border border-white/5 bg-[#0A0A0A]/80 backdrop-blur-sm hover:border-white/10 transition-all duration-300">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <stat.icon
                    size={20}
                    className="text-gray-500 group-hover:text-gray-400 transition-colors"
                  />
                  <div
                    className={`w-2 h-2 rounded-full bg-linear-to-r ${stat.color}`}
                  ></div>
                </div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-black text-[#E1E1E1] mb-1 sm:mb-2">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 font-inter tracking-wide">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium Testimonials Grid - Masonry Layout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-5 md:gap-6"
        >
          {clients.map((client, index) => {
            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative mb-4 sm:mb-5 md:mb-6 break-inside-avoid"
              >
                {/* Card Background */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-linear-to-br from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Card Content */}
                <div className="relative h-full p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border shadow-inner shadow-white/20 border-white/5 bg-[#0A0A0A]/60 backdrop-blur-sm hover:border-white/10 transition-all duration-300 flex flex-col">
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <Quote size={48} className="text-white" />
                  </div>

                  {/* Rating Stars */}
                  <div
                    className="flex gap-1 mb-4 sm:mb-5"
                    aria-label={`Rated ${client.rating} out of 5 stars`}
                  >
                    {Array.from({ length: client.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        aria-hidden="true"
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 0.9 + index * 0.1 + i * 0.05,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <Star
                          size={14}
                          className="fill-yellow-500 text-yellow-500"
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review Text */}
                  <motion.p className="text-gray-300/90 text-sm sm:text-base leading-relaxed grow mb-5 sm:mb-6 font-inter relative z-10">
                    "{client.review}"
                  </motion.p>

                  {/* Divider */}
                  <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent mb-4 sm:mb-5"></div>

                  {/* Client Info */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Avatar */}
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-linear-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
                      {client.image ? (
                        <img
                          src={client.image || defaultAvatar}
                          alt={client.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm sm:text-base font-semibold text-gray-300">
                          {client.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-semibold text-[#E1E1E1] truncate">
                        {client.name}
                      </h4>
                      <p className="text-xs text-gray-500 truncate">
                        {client.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-10 sm:p-14 max-w-2xl mx-auto">
            <p className="text-gray-500 text-xs font-mono tracking-widest uppercase mb-3">
              Ready to work together?
            </p>
            <h3 className="text-2xl sm:text-3xl font-playfair font-black text-[#E1E1E1] mb-4 leading-tight">
              Let's build something{" "}
              <span className="text-gray-400 italic font-tinos">great</span>
            </h3>
            <p className="text-gray-400 text-sm font-merriweather mb-8 max-w-md mx-auto leading-relaxed">
              Join 10+ happy clients who've trusted me to craft designs that
              communicate clearly and convert.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link
                to="/contact"
                className="relative group inline-flex items-center gap-3 h-12 px-8 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full font-semibold overflow-hidden transition-all duration-300"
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
                <span className="relative z-10 font-merriweather text-gray-300">
                  Start a Project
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
                  <ArrowRight size={15} className="text-gray-300" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ClientReviews;
