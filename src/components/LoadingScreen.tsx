import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    "Sharpening pencils...",
    "Adjusting layers...",
    "Fine-tuning colors...",
    "Portfolio ready!",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const textTimer = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % loadingTexts.length);
    }, 800);

    return () => clearInterval(textTimer);
  }, [loadingTexts.length]);

  return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-gradient-to-br from-black to-black/20 flex items-center justify-center"
        >
          {/* Main loading content */}
          <div className="relative z-10 text-center">
            {/* Logo/Name with typewriter effect */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-12"
            >
              {/* Animated Name */}
              <motion.div
                className="text-5xl md:text-6xl font-transcity sm:tracking-wider mb-4 bg-gradient-to-b from-[#FFFAFA] to-[#545353] bg-clip-text text-transparent"
                initial={{
                  opacity: 0,
                  y: 50,
                  rotateX: -90,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 100,
                }}
              >
                MEET SAVANI
              </motion.div>

              {/* Typewriter effect for loading text */}
              <span className="overflow-hidden">
                {loadingTexts[currentText].split("").map((char, index) => (
                  <motion.span
                    key={`${currentText}-${index}`}
                    className="inline-block text-lg sm:text-xl font-playfair font-black bg-gradient-to-b from-[#c2c0c0] to-[#545353] bg-clip-text text-transparent"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.05,
                      delay: index * 0.03,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </motion.div>

            {/* Rotating loading ring */}
            <div className="relative mt-10 mb-16">
              <motion.div
                className="w-32 h-32 mx-auto relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-0 rounded-full border-4 border-black" />
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-white border-r-white"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>

              {/* Inner pulsing circle */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-b from-white to-[#545353] rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Progress bar */}
            <div className="w-80 mx-auto mt-28 mb-8">
              {" "}
              {/* mt-32 */}
              <div className="bg-slate-800/50 rounded-full h-2 overflow-hidden border border-slate-700/50">
                <motion.div
                  className="h-full bg-gradient-to-br from-white to-[#545353] rounded-full relative overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Shimmer effect on progress bar */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </div>
              {/* Progress percentage */}
              <motion.div
                className="text-center mt-3 text-gray-300 font-mono text-lg font-semibold"
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {progress}%
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
  );
};

export default LoadingScreen;
