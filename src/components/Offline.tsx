import { motion } from 'framer-motion';
import { Wifi } from 'lucide-react';

const Offline = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl"></div>
            <Wifi size={80} className="text-red-500 relative" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl sm:text-5xl font-black mb-4 bg-linear-to-b from-[#FFFAFA] to-[#505050] bg-clip-text text-transparent"
        >
          Oops!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-gray-400 mb-6"
        >
          You're currently offline
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-base text-gray-500 mb-8"
        >
          Please check your internet connection and try again. This page will refresh automatically once you're back online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span>Offline Mode</span>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-playfair hover:bg-white/20 transition-all duration-300"
          >
            Try Again
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <p className="text-xs text-gray-500">
            Reconnecting in real-time...
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Offline;
