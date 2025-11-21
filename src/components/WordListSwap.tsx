import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface WordListSwapProps {
  words: string[];
  interval?: number;
  animation?: "slide-up" | "slide-down" | "fade" | "scale";
  className?: string;
  auto?: boolean;
}

const animations = {
  "slide-up": {
    initial: { y: "100%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    exit: { y: "-100%", opacity: 0 }
  },
  "slide-down": {
    initial: { y: "-100%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    exit: { y: "100%", opacity: 0 }
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  scale: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 }
  }
};

const WordListSwap: React.FC<WordListSwapProps> = ({
  words,
  interval = 3000,
  animation = "slide-up",
  className,
  auto = true
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);

    return () => clearInterval(id);
  }, [words.length, interval, auto]);

  const animateConfig = animations[animation];

  return (
    <div className={`inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={animateConfig.initial}
          animate={animateConfig.animate}
          exit={animateConfig.exit}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-block bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent h-14"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default WordListSwap;
