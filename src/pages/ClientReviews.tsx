import React from 'react';
import { motion } from 'framer-motion';
import { clients, getClientStats } from '../constants/clients';
import { Star } from 'lucide-react';

const ClientReviews: React.FC = () => {
  const clientStats = getClientStats();

  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen relative overflow-hidden bg-[#0A0A0A]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-20"
        >
          <p className="text-gray-400 text-sm text-center font-inter font-black tracking-widest uppercase mb-4">
            Client Testimonials
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-5xl text-center font-satoshi mb-4">
            What My Clients{' '}
            <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
              Say
            </span>
          </h1>
          <p className="text-gray-500 text-base text-center font-inter max-w-2xl mx-auto">
            Trusted by leading brands and individuals for delivering exceptional design solutions.
          </p>
        </motion.div>

        {/* Marquee Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-20 py-8 overflow-hidden border-y border-white/10"
        >
          <motion.div
            className="flex gap-8"
            initial={{ x: 0 }}
            animate={{ x: -1000 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...clients, ...clients].map((client, index) => (
              <motion.div
                key={`marquee-${index}`}
                className="flex-shrink-0 min-w-max"
              >
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 font-inter text-sm">
                    {client.name}
                  </span>
                  <span className="text-yellow-400">•</span>
                  <span className="text-gray-500 font-inter text-sm">
                    {client.company}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mt-2 max-w-xs">
                  "{client.review}"
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 sm:gap-6 mb-20 max-w-3xl mx-auto"
        >
          {[
            { label: 'Happy Clients', value: clientStats.totalClients },
            { label: 'Rating', value: `${clientStats.averageRating}⭐` },
            { label: '5-Star Reviews', value: clientStats.fiveStarReviews },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -3, borderColor: 'rgba(255, 255, 255, 0.3)' }}
              className="text-center p-5 sm:p-6 rounded-xl border border-white/10 bg-[#0f0f0f] transition-all duration-300"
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
            const isLarge = index === 0 || index === 3;

            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.08, duration: 0.6 }}
                whileHover={{ y: -8, borderColor: 'rgba(255, 255, 255, 0.2)' }}
                className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#0f0f0f] shadow-inner shadow-white/5 transition-all duration-300 p-6 sm:p-8 flex flex-col h-full ${
                  isLarge ? 'md:col-span-1 lg:col-span-2 lg:row-span-1' : ''
                }`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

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
                        transition={{ delay: 0.7 + index * 0.08 + i * 0.05, type: 'spring' }}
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
                <motion.p className="text-gray-300 text-sm sm:text-base leading-relaxed flex-grow relative z-10 font-inter">
                  "{client.review}"
                </motion.p>

                {/* Accent Line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: 0.7 + index * 0.08, duration: 0.8 }}
                  className="mt-6 h-px bg-gradient-to-r from-white/20 via-white/5 to-transparent"
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 font-inter mb-6">
            Ready to start your project?
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group inline-block"
          >
            <a
              href="/contact"
              className="relative group h-12 bg-black px-8 py-3 shadow-[#FFFAFA] shadow-sm rounded-full flex items-center gap-3 transition-all duration-300 font-semibold border border-white/20 overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                animate={{ x: ['-100%', '100%'] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: 'easeInOut',
                }}
              />
              <span className="relative z-10 text-[#E1E1E1] font-['Playfair_Display']">
                Let's Collaborate
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ClientReviews;
