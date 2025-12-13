import React from 'react';
import { motion } from 'framer-motion';
import { clients, getClientStats } from '../constants/clients';
import { Star } from 'lucide-react';

const ClientReviews: React.FC = () => {
  const clientStats = getClientStats();

  // Create duplicated arrays for seamless marquee
  const doubledClients = [...clients, ...clients];

  return (
    <>
      {/* Hero Section */}
      <motion.section
      id="reviews"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-gradient-to-br from-black to-gray-900 min-h-screen"
      >
        <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gradient-to-br from-black flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              CLIENT REVIEWS
            </span>
          </h1>
          <p className="text-gray-300 text-lg font-mono max-w-2xl mx-auto">
            Trusted by {clientStats.totalClients}+ satisfied clients worldwide
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 mb-20 w-full max-w-3xl"
        >
          {[
            { label: "Total Clients", value: clientStats.totalClients },
            { label: "Average Rating", value: `${clientStats.averageRating}★` },
            { label: "5-Star Reviews", value: clientStats.fiveStarReviews },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 text-center"
            >
              <p className="text-gray-400 text-sm sm:text-base font-mono mb-2">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* First Marquee Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-black via-purple-900/10 to-black py-8 overflow-hidden border-y border-purple-500/20"
      >
        <motion.div
          className="flex gap-6"
          initial={{ x: 0 }}
          animate={{ x: [-100, -100 * clients.length] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {doubledClients.map((client, index) => (
            <motion.div
              key={`marquee-1-${index}`}
              className="flex-shrink-0 w-80 bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    {client.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{client.company}</p>
                  <p className="text-purple-400 text-xs font-mono">
                    {client.role}
                  </p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: client.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                "{client.review}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Second Marquee Line (Reversed) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-black via-pink-900/10 to-black py-8 overflow-hidden border-b border-pink-500/20"
      >
        <motion.div
          className="flex gap-6"
          initial={{ x: 0 }}
          animate={{ x: [-100 * clients.length, -100] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {doubledClients.map((client, index) => (
            <motion.div
              key={`marquee-2-${index}`}
              className="flex-shrink-0 w-80 bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-pink-500/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    {client.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{client.company}</p>
                  <p className="text-pink-400 text-xs font-mono">
                    {client.role}
                  </p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: client.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                "{client.review}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* All Reviews Grid Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gradient-to-br from-black flex flex-col items-center px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-16 max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6">
            ALL
            <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              {" "}
              TESTIMONIALS
            </span>
          </h2>
          <p className="text-gray-400 font-mono">
            Read what our amazing clients have to say about working with us
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-lg mb-1">
                    {client.name}
                  </h3>
                  <p className="text-purple-400 text-sm font-mono">
                    {client.role}
                  </p>
                  <p className="text-gray-400 text-sm">{client.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: client.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed flex-grow">
                "{client.review}"
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      </motion.section>
    </>
  );
};

export default ClientReviews;
