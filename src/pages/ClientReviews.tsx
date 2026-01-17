import React from "react";
import { motion } from "framer-motion";
import { clients, getClientStats } from "../constants/clients";
import { Star } from "lucide-react";
import { projects } from "../constants/portfolio";
// import PortfolioNotice from "../components/PortfolioAlert";

const ClientReviews: React.FC = () => {
  const clientStats = getClientStats();

  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-10 relative overflow-hidden"
    >
      {/* PAGE-SPECIFIC ALERT */}
      {/* <PortfolioNotice /> */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-4">
            What My Clients{" "}
            <span className="text-gray-400 font-tinos">Say</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto mb-6">
            Trusted by leading brands and individuals for delivering exceptional
            design solutions.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 sm:gap-6 mb-20 max-w-3xl mx-auto"
        >
          {[
            { label: "Happy Clients", value: projects.length },
            { label: "Rating", value: `${clientStats.averageRating}⭐` },
            { label: "Years", value: 1.5 + `+` },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -3, borderColor: "rgba(255, 255, 255, 0.3)" }}
              className="text-center p-5 sm:p-6 rounded-xl shadow-inner shadow-white/20 bg-[#0A0A0A] transition-all duration-300"
            >
              <p className="text-gray-400 text-xs sm:text-sm font-inter tracking-widest uppercase mb-3">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-black text-[#E1E1E1]">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid - Bold Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          {clients.map((client, index) => {
            // const isLarge = index === 0 || index === 3;
            const isLarge = client.review.length > 180; // Generate grid based on review text length
            // const isLarge = index % 4 === 0 || index % 4 === 3; // Pattern-based

            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.08, duration: 0.6 }}
                whileHover={{ y: -8, borderColor: "rgba(255, 255, 255, 0.2)" }}
                className={`group relative rounded-4xl overflow-hidden shadow-inner shadow-white/20 bg-[#0A0A0A] transition-all duration-300 p-6 sm:p-8 flex flex-col h-full ${
                  isLarge ? "md:col-span-1 lg:col-span-2 lg:row-span-1" : ""
                }`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-white/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Header */}
                <div className="relative z-10 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#E1E1E1] mb-1">
                      {client.name}
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm font-inter tracking-wider">
                      {client.role}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {client.company}
                    </p>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1.5">
                    {Array.from({ length: client.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.7 + index * 0.08 + i * 0.05,
                          type: "spring",
                        }}
                      >
                        <Star
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <motion.p className="text-gray-300 text-sm sm:text-base leading-relaxed grow relative z-10 font-inter">
                  "{client.review}"
                </motion.p>

                {/* Accent Line */}
                <motion.div
                  initial={{ width: 0.5 }}
                  whileInView={{ width: "100%" }}
                  transition={{ delay: 0.7 + index * 0.08, duration: 0.8 }}
                  className="mt-6 h-px bg-linear-to-r from-white/20 via-white/5 to-transparent"
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ClientReviews;
